import os
import re
from typing import List, Dict, Any
from pathlib import Path
import markdown
from bs4 import BeautifulSoup
import frontmatter
from dataclasses import dataclass
import asyncio

@dataclass
class DocumentChunk:
    id: str
    text: str
    metadata: Dict[str, Any]
    embedding: List[float] = None

class DocumentProcessor:
    """
    Processes documents from the content/chapters/ directory, extracts text, code blocks, and metadata,
    and chunks content for RAG pipeline.
    """

    def __init__(self, docs_path: str = "C:/Users/Sabhi Irfan/Book/content/chapters"):
        self.docs_path = Path(docs_path)
        self.supported_extensions = {'.md', '.mdx'}
        self.chunk_size = 1000  # tokens per chunk
        self.chunk_overlap = 100  # overlap between chunks
        
    def extract_content(self, file_path: Path) -> List[DocumentChunk]:
        """
        Extract content from a single document file, including text, code blocks, and metadata.
        """
        chunks = []
        
        try:
            # Parse the document based on its extension
            if file_path.suffix in ['.md', '.mdx']:
                content, metadata = self._parse_markdown(file_path)
            else:
                # For unsupported formats, just read as plain text
                with open(file_path, 'r', encoding='utf-8') as f:
                    content = f.read()
                metadata = {"source": str(file_path), "extension": file_path.suffix}
            
            # Create chunks from the content
            file_chunks = self._create_chunks(content, metadata, file_path)
            chunks.extend(file_chunks)
            
        except Exception as e:
            print(f"Error processing file {file_path}: {str(e)}")
            
        return chunks
    
    def _parse_markdown(self, file_path: Path) -> tuple:
        """
        Parse markdown file, extracting content and metadata.
        Enhanced to extract chapter-specific information.
        """
        with open(file_path, 'r', encoding='utf-8') as f:
            post = frontmatter.load(f)
            content = post.content
            metadata = post.metadata

        # Add source information to metadata
        metadata["source"] = str(file_path)
        metadata["file_path"] = str(file_path)
        metadata["file_name"] = file_path.name
        metadata["extension"] = file_path.suffix

        # Extract chapter information from filename
        # Expected format: ch{number}.{lang}.mdx (e.g., ch1.en.mdx, ch01.ur.mdx)
        name_parts = file_path.stem.split('.')
        if len(name_parts) >= 2:
            chapter_part = name_parts[0]  # e.g., "ch1" or "ch01"
            language_part = name_parts[1]  # e.g., "en" or "ur"

            # Extract chapter number
            import re
            chapter_match = re.search(r'ch(\d+)', chapter_part)
            if chapter_match:
                metadata["chapter_number"] = int(chapter_match.group(1))
                metadata["chapter_id"] = f"chapter_{chapter_match.group(1)}"

            metadata["language"] = language_part

        # Add default values if not in frontmatter
        if "title" not in metadata:
            metadata["title"] = file_path.stem
        if "description" not in metadata:
            metadata["description"] = f"Content from {file_path.stem}"

        # Extract section hierarchy from content
        metadata["sections"] = self._extract_sections(content)

        return content, metadata

    def _extract_sections(self, content: str) -> List[Dict[str, Any]]:
        """
        Extract section hierarchy from markdown content.
        """
        sections = []
        lines = content.split('\n')

        current_section = None
        for line in lines:
            # Check for markdown headers (##, ###, etc.)
            if line.startswith('#'):
                # Count the number of # to determine header level
                header_level = 0
                for char in line:
                    if char == '#':
                        header_level += 1
                    else:
                        break

                # Extract header text
                header_text = line[header_level:].strip()

                section = {
                    'level': header_level,
                    'title': header_text,
                    'start_line': lines.index(line)
                }

                sections.append(section)

        return sections
    
    def _create_chunks(self, content: str, metadata: Dict, file_path: Path) -> List[DocumentChunk]:
        """
        Create chunks from content, preserving code blocks and section structure.
        Enhanced for textbook content with respect to section boundaries.
        """
        chunks = []

        # First, extract and preserve code blocks
        code_blocks = []
        pattern = r'```(\w*)\n(.*?)```'
        matches = list(re.finditer(pattern, content, re.DOTALL))

        # Extract code blocks and replace them with placeholders
        processed_content = content
        for i, match in enumerate(matches):
            lang = match.group(1) if match.group(1) else 'text'
            code = match.group(2)
            placeholder = f"[CODE_BLOCK_{i}]"
            code_blocks.append({
                "index": i,
                "code": code,
                "language": lang,
                "original": match.group(0)
            })
            processed_content = processed_content.replace(match.group(0), placeholder, 1)

        # Split content by sections to respect section boundaries
        sections = self._split_by_sections(processed_content)

        for i, section in enumerate(sections):
            # Process each section into smaller chunks if needed
            section_chunks = self._process_section(section, code_blocks, file_path, metadata)
            chunks.extend(section_chunks)

        return chunks

    def _split_by_sections(self, content: str) -> List[str]:
        """
        Split content by markdown sections while preserving section integrity.
        """
        lines = content.split('\n')
        sections = []
        current_section = []

        for line in lines:
            # Check if this line is a section header
            if line.strip().startswith('#'):
                # If we have accumulated content, save the previous section
                if current_section:
                    sections.append('\n'.join(current_section))
                    current_section = []

                # Add the header line to the new section
                current_section.append(line)
            else:
                # Add non-header content to current section
                current_section.append(line)

        # Add the last section if it has content
        if current_section:
            sections.append('\n'.join(current_section))

        return sections

    def _process_section(self, section: str, code_blocks: List[Dict], file_path: Path,
                         base_metadata: Dict) -> List[DocumentChunk]:
        """
        Process a single section into appropriate chunks.
        """
        chunks = []

        # If the section is small enough, keep it as a single chunk
        if len(section) <= self.chunk_size:
            # Replace placeholders with actual code blocks
            processed_section = section
            for block in code_blocks:
                processed_section = processed_section.replace(
                    f"[CODE_BLOCK_{block['index']}]",
                    f"```{block['language']}\n{block['code']}\n```"
                )

            chunk_id = f"{file_path.name}_section_{len(chunks) + 1}"
            chunk_metadata = base_metadata.copy()
            chunk_metadata["chunk_id"] = chunk_id
            # Add section-specific metadata
            header_line = section.split('\n')[0] if section.split('\n') else ""
            if header_line.strip().startswith('#'):
                chunk_metadata["section_title"] = header_line.strip('# ').strip()

            chunks.append(DocumentChunk(
                id=chunk_id,
                text=processed_section.strip(),
                metadata=chunk_metadata
            ))
        else:
            # If the section is too large, split it further
            subsections = self._split_large_section(section)
            for j, subsection in enumerate(subsections):
                # Replace placeholders with actual code blocks
                processed_subsection = subsection
                for block in code_blocks:
                    processed_subsection = processed_subsection.replace(
                        f"[CODE_BLOCK_{block['index']}]",
                        f"```{block['language']}\n{block['code']}\n```"
                    )

                chunk_id = f"{file_path.name}_section_{len(chunks) + 1}_part_{j + 1}"
                chunk_metadata = base_metadata.copy()
                chunk_metadata["chunk_id"] = chunk_id
                # Add section-specific metadata
                lines = subsection.split('\n')
                header_line = ""
                for line in lines:
                    if line.strip().startswith('#'):
                        header_line = line.strip('# ').strip()
                        break
                if header_line:
                    chunk_metadata["section_title"] = header_line

                chunks.append(DocumentChunk(
                    id=chunk_id,
                    text=processed_subsection.strip(),
                    metadata=chunk_metadata
                ))

        return chunks

    def _split_large_section(self, section: str) -> List[str]:
        """
        Split a large section into smaller chunks while trying to maintain logical groupings.
        """
        chunks = []
        paragraphs = section.split('\n\n')

        current_chunk = ""
        for paragraph in paragraphs:
            if len(current_chunk) + len(paragraph) <= self.chunk_size:
                current_chunk += paragraph + "\n\n"
            else:
                if current_chunk.strip():
                    chunks.append(current_chunk.strip())
                current_chunk = paragraph + "\n\n"

        # Add the last chunk if it has content
        if current_chunk.strip():
            chunks.append(current_chunk.strip())

        return chunks
    
    def _split_content(self, content: str) -> List[str]:
        """
        Split content into sentences or paragraphs preserving structure.
        """
        # Split by multiple newlines first (paragraphs)
        paragraphs = re.split(r'\n\s*\n+', content)
        
        sentences = []
        for para in paragraphs:
            if len(para.strip()) == 0:
                continue
                
            # Split longer paragraphs by sentences
            if len(para) > 1000:  # If paragraph is too long
                para_sentences = re.split(r'[.!?]+\s+', para)
                sentences.extend([s + ('.' if not s.endswith(('.', '!', '?')) else '') for s in para_sentences if s.strip()])
            else:
                sentences.append(para)
        
        return sentences
    
    def process_all_documents(self) -> List[DocumentChunk]:
        """
        Process all documents in the docs directory.
        """
        all_chunks = []
        
        for ext in self.supported_extensions:
            for file_path in self.docs_path.rglob(f"*{ext}"):
                print(f"Processing: {file_path}")
                chunks = self.extract_content(file_path)
                all_chunks.extend(chunks)
        
        print(f"Total chunks processed: {len(all_chunks)}")
        return all_chunks
    
    def get_document_structure(self) -> Dict[str, Any]:
        """
        Get the structure of documents in the directory.
        """
        structure = {
            "directories": [],
            "files": []
        }
        
        for item in self.docs_path.rglob("*"):
            if item.is_dir():
                structure["directories"].append(str(item))
            elif item.suffix in self.supported_extensions:
                structure["files"].append({
                    "path": str(item),
                    "name": item.name,
                    "size": item.stat().st_size
                })
        
        return structure


# Example usage
if __name__ == "__main__":
    processor = DocumentProcessor()

    # Get document structure
    structure = processor.get_document_structure()
    print(f"Found {len(structure['files'])} markdown files in chapters directory")

    # Process all documents (or just a sample for testing)
    all_chunks = processor.process_all_documents()

    # Print information about first few chunks
    for i, chunk in enumerate(all_chunks[:3]):
        print(f"\nChunk {i+1}:")
        print(f"ID: {chunk.id}")
        print(f"Length: {len(chunk.text)} characters")
        print(f"Metadata keys: {list(chunk.metadata.keys())}")
        print(f"Chapter: {chunk.metadata.get('chapter_number', 'N/A')}")
        print(f"Section: {chunk.metadata.get('section_title', 'N/A')}")
        print(f"Language: {chunk.metadata.get('language', 'N/A')}")
        print(f"Text preview: {chunk.text[:200]}...")