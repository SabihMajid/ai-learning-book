---
sidebar_position: 2
title: 'Module 1: Robotic Nervous System (ROS 2)'
---

# Module 1: Robotic Nervous System (ROS 2)

## 📘 Introduction to ROS 2

The Robot Operating System 2 (ROS 2) serves as the nervous system of modern robotic systems, providing the essential communication infrastructure that enables different components of a robot to work together seamlessly. Unlike its predecessor, ROS 2 is built from the ground up to be production-ready, robust, and suitable for real-world applications including autonomous vehicles, industrial robots, and service robots.

ROS 2 is not an actual operating system but rather a middleware framework that provides services such as hardware abstraction, device drivers, libraries, visualization tools, message-passing, package management, and more. It enables robots to be built with modular components that can communicate with each other reliably, regardless of the programming language they're written in or the computers they're running on.

The importance of ROS 2 in robotics cannot be overstated. It provides a standardized way for researchers and engineers to share code, reuse existing packages, and build complex robotic systems without starting from scratch. This standardization has accelerated innovation in robotics by allowing the community to build upon each other's work rather than constantly reinventing basic functionality.

ROS 2 uses the Data Distribution Service (DDS) as its underlying communication middleware, which provides real-time, reliable, fault-tolerant, scalable, and high-performance data exchange. DDS enables ROS 2 to support distributed systems, real-time communication, and robust message delivery - features that are essential for production robotics applications.

## 🧠 Core Concepts of ROS 2

### Nodes and Communication Architecture

In ROS 2, a **node** is an executable that uses ROS client library to communicate with other nodes. Nodes are the fundamental building blocks of a ROS 2 system, and each node typically performs a specific task within the larger robotic system. For example, one node might handle sensor data processing, another might perform path planning, and a third might control the robot's actuators.

The communication between nodes in ROS 2 follows a distributed architecture based on the publisher-subscriber pattern. This architecture allows nodes to communicate without having direct knowledge of each other, providing loose coupling and modularity. Nodes can be written in different programming languages and run on different machines, yet still communicate seamlessly through ROS 2's communication layer.

**Node communication patterns include:**
- **Topics**: Unidirectional, asynchronous communication for streaming data
- **Services**: Bidirectional, synchronous communication for request-response interactions  
- **Actions**: Bidirectional communication for long-running tasks with feedback
- **Parameters**: Configuration values that can be changed at runtime

### Topics and Publishers/Subscribers

Topics in ROS 2 represent named buses over which nodes exchange messages. The topic-based communication follows a publish-subscribe model where publishers send messages to topics and subscribers receive messages from topics. This pattern enables one-to-many, many-to-one, and many-to-many communication scenarios.

The key advantage of topic-based communication is its asynchronous nature. Publishers don't need to know who is subscribing to their messages, and subscribers don't need to know who is publishing messages. This decoupling allows for flexible system architectures where nodes can be added, removed, or replaced without affecting the overall system.

Messages are the fundamental data structures that flow between nodes through topics. Each message has a specific type definition that describes its structure, including the names and types of its fields. ROS 2 provides built-in message types for common data structures like points, poses, images, and sensor readings, while also allowing users to define custom message types for application-specific needs.

### Services and Client/Server Pattern

Services in ROS 2 provide synchronous communication for request-response interactions. A service has a specific request type and a response type, and communication follows a client-server pattern where a client sends a request to a server and waits for a response. This pattern is ideal for operations that have a clear beginning and end, such as triggering a specific behavior or requesting a computation result.

Service communication is synchronous, meaning the client blocks until it receives a response from the server. This makes services suitable for operations that need to complete before the requesting node can continue, such as calibration procedures, complex computations requiring result feedback, or state queries.

### Actions for Long-Running Tasks

Actions extend the service concept to handle long-running tasks that require feedback and the ability to cancel. An action defines three message types: goal, feedback, and result. The action client sends a goal to the action server, receives feedback during execution, and eventually receives a result when the goal is achieved or cancelled.

Actions are particularly useful for navigation tasks, manipulation operations, or any task that takes a significant amount of time to complete and benefits from intermediate feedback or cancellation capabilities.

## 🏗 ROS 2 Architecture and Framework

### DDS Integration and Middleware

The Data Distribution Service (DDS) integration represents the most significant architectural change in ROS 2 compared to ROS 1. DDS is an OMG (Object Management Group) standard for real-time, distributed, and scalable data exchange. It provides features like real-time performance, configurable quality of service (QoS) policies, and robust network communication.

DDS enables ROS 2 to support:
- **Real-time performance** with deterministic behavior
- **Quality of Service (QoS) policies** that allow fine-tuning of communication behavior
- **Built-in discovery** of participants in the system
- **Reliable message delivery** with configurable reliability levels
- **Security features** including authentication and encryption
- **Language independence** with native implementations in multiple languages

The QoS policies in DDS allow ROS 2 to adapt to different network conditions and application requirements. These policies include reliability (best-effort vs. reliable delivery), durability (how long to keep messages for late-joining subscribers), liveliness (how to detect active participants), and deadline (how often data should be updated).

### Client Libraries and Language Support

ROS 2 provides client libraries that abstract the underlying DDS implementation and provide consistent APIs across different programming languages. The core client library is written in C++ (rclcpp), with other language bindings built on top of common implementation components (rcl - ROS Client Library).

**Supported programming languages include:**
- **C++ (rclcpp)**: The primary implementation with the best performance
- **Python (rclpy)**: High-level access for rapid prototyping and scripting
- **Rust**: Modern systems programming with memory safety
- **Java**: Enterprise integration and Android compatibility
- **C**: Low-level embedded systems support

The language independence enables teams to choose the right tool for each component while maintaining seamless communication between differently-typed nodes.

### Package Management and Build System

ROS 2 uses the colcon build system, which provides a flexible and parallel build infrastructure for ROS packages. Unlike the catkin-based build system in ROS 1, colcon can build packages in parallel and supports building packages that don't use ROS interfaces.

ROS 2 packages are organized using the ament build system, which provides tools for package discovery, dependency management, and installation. Each package contains a `package.xml` file that describes its dependencies, maintainers, and other metadata, along with a `CMakeLists.txt` file for build instructions.

## 🔥 Real-World Applications of ROS 2

### Industrial and Manufacturing Robotics

ROS 2 has found extensive applications in industrial automation and manufacturing environments where reliability and real-time performance are critical. Companies like ABB, KUKA, and Universal Robots have adopted ROS 2 for their robotic solutions, taking advantage of its real-time capabilities and robust communication infrastructure.

In manufacturing, ROS 2 enables the integration of various robotic systems including:
- **Assembly robots** that perform precise manipulation tasks
- **Material handling systems** that transport components between workstations
- **Quality inspection systems** that use computer vision for defect detection
- **Collaborative robots** that work safely alongside human operators

The real-time capabilities of ROS 2, combined with its QoS policies, make it suitable for applications where timing constraints are critical, such as synchronized multi-robot operations or high-speed manufacturing processes.

### Autonomous Vehicles and Mobile Robotics

The autonomous vehicle industry has embraced ROS 2 for its ability to handle complex sensor fusion, planning, and control tasks while meeting automotive safety requirements. Companies developing autonomous vehicles, drones, and mobile robots find ROS 2's architecture well-suited for these applications.

Key applications include:
- **Sensor processing**: Integration of LiDAR, cameras, radar, IMU, and GPS
- **Perception systems**: Object detection, tracking, and classification
- **Path planning**: Trajectory generation and obstacle avoidance
- **Control systems**: Low-level actuator control and vehicle dynamics
- **Mapping and localization**: SLAM algorithms and position estimation

### Healthcare and Service Robotics

ROS 2 is increasingly used in healthcare and service robotics applications where safety, reliability, and human interaction are paramount. These applications benefit from ROS 2's mature ecosystem of perception, manipulation, and navigation packages.

Healthcare applications include:
- **Surgical robots** that assist surgeons with precision tasks
- **Rehabilitation robots** that assist with physical therapy
- **Assistive robots** that help elderly or disabled individuals

Service robotics applications span:
- **Hospital service robots** for delivery and disinfection
- **Restaurant robots** for food service and delivery
- **Retail robots** for inventory management and customer assistance
- **Domestic robots** for household tasks and companionship

## 💻 ROS 2 Code Examples

### Basic Publisher Node

```cpp
#include <chrono>
#include <functional>
#include <memory>
#include <string>
#include <sstream>

#include "rclcpp/rclcpp.hpp"
#include "std_msgs/msg/string.hpp"

using namespace std::chrono_literals;

class MinimalPublisher : public rclcpp::Node
{
public:
  MinimalPublisher()
  : Node("minimal_publisher"), count_(0)
  {
    publisher_ = this->create_publisher<std_msgs::msg::String>("topic", 10);
    timer_ = this->create_wall_timer(
      500ms, std::bind(&MinimalPublisher::timer_callback, this));
  }

private:
  void timer_callback()
  {
    auto message = std_msgs::msg::String();
    message.data = "Hello, world! " + std::to_string(count_++);
    RCLCPP_INFO(this->get_logger(), "Publishing: '%s'", message.data.c_str());
    publisher_->publish(message);
  }
  rclcpp::TimerBase::SharedPtr timer_;
  rclcpp::Publisher<std_msgs::msg::String>::SharedPtr publisher_;
  size_t count_;
};

int main(int argc, char * argv[])
{
  rclcpp::init(argc, argv);
  rclcpp::spin(std::make_shared<MinimalPublisher>());
  rclcpp::shutdown();
  return 0;
}
```

### Basic Subscriber Node

```cpp
#include <memory>
#include <sstream>

#include "rclcpp/rclcpp.hpp"
#include "std_msgs/msg/string.hpp"

class MinimalSubscriber : public rclcpp::Node
{
public:
  MinimalSubscriber()
  : Node("minimal_subscriber")
  {
    subscription_ = this->create_subscription<std_msgs::msg::String>(
      "topic", 10, std::bind(&MinimalSubscriber::topic_callback, this, _1));
  }

private:
  void topic_callback(const std_msgs::msg::String::SharedPtr msg) const
  {
    RCLCPP_INFO(this->get_logger(), "I heard: '%s'", msg->data.c_str());
  }
  rclcpp::Subscription<std_msgs::msg::String>::SharedPtr subscription_;
};

int main(int argc, char * argv[])
{
  rclcpp::init(argc, argv);
  rclcpp::spin(std::make_shared<MinimalSubscriber>());
  rclcpp::shutdown();
  return 0;
}
```

### Service Server Implementation

```cpp
#include "rclcpp/rclcpp.hpp"
#include "example_interfaces/srv/add_two_ints.hpp"

class MinimalService : public rclcpp::Node
{
public:
  MinimalService()
  : Node("minimal_service")
  {
    service_ = this->create_service<example_interfaces::srv::AddTwoInts>(
      "add_two_ints",
      std::bind(&MinimalService::add, this, _1, _2));
  }

private:
  void add(const example_interfaces::srv::AddTwoInts::Request::SharedPtr request,
          const example_interfaces::srv::AddTwoInts::Response::SharedPtr response)
  {
    response->sum = request->a + request->b;
    RCLCPP_INFO(rclcpp::get_logger("rclcpp"), 
                "Incoming request\na: %ld, b: %ld", request->a, request->b);
    RCLCPP_INFO(rclcpp::get_logger("rclcpp"), "sending back response: [%ld]", response->sum);
  }
  rclcpp::Service<example_interfaces::srv::AddTwoInts>::SharedPtr service_;
};

int main(int argc, char * argv[])
{
  rclcpp::init(argc, argv);
  rclcpp::spin(std::make_shared<MinimalService>());
  rclcpp::shutdown();
  return 0;
}
```

### Service Client Implementation

```cpp
#include "rclcpp/rclcpp.hpp"
#include "example_interfaces/srv/add_two_ints.hpp"

class MinimalClient : public rclcpp::Node
{
public:
  MinimalClient()
  : Node("minimal_client")
  {
    client_ = this->create_client<example_interfaces::srv::AddTwoInts>("add_two_ints");
  }

  void send_request(int64_t a, int64_t b)
  {
    auto request = std::make_shared<example_interfaces::srv::AddTwoInts::Request>();
    request->a = a;
    request->b = b;

    while (!client_->wait_for_service(1s)) {
      if (!rclcpp::ok()) {
        RCLCPP_ERROR(this->get_logger(), "Interrupted while waiting for the service. Exiting.");
        return;
      }
      RCLCPP_INFO(this->get_logger(), "Service not available, waiting again...");
    }

    auto result = client_->async_send_request(request);
    // Wait for the result
    if (rclcpp::spin_until_future_complete(this->get_node_base_interface(), result) ==
      rclcpp::FutureReturnCode::SUCCESS)
    {
      RCLCPP_INFO(this->get_logger(), "Result of add_two_ints: %ld",
                 result.get()->sum);
    } else {
      RCLCPP_ERROR(this->get_logger(), "Failed to call service add_two_ints");
    }
  }

private:
  rclcpp::Client<example_interfaces::srv::AddTwoInts>::SharedPtr client_;
};

int main(int argc, char * argv[])
{
  rclcpp::init(argc, argv);
  auto client = std::make_shared<MinimalClient>();
  
  // Send a request
  client->send_request(2, 3);
  
  rclcpp::spin(client);
  rclcpp::shutdown();
  return 0;
}
```

### Action Server Implementation

```cpp
#include <functional>
#include <memory>
#include <string>
#include <sstream>

#include "rclcpp/rclcpp.hpp"
#include "rclcpp_action/rclcpp_action.hpp"
#include "example_interfaces/action/fibonacci.hpp"

class FibonacciActionServer : public rclcpp::Node
{
public:
  using Fibonacci = example_interfaces::action::Fibonacci;
  using GoalHandleFibonacci = rclcpp_action::ServerGoalHandle<Fibonacci>;

  explicit FibonacciActionServer(const rclcpp::NodeOptions & options = rclcpp::NodeOptions())
  : Node("fibonacci_action_server", options)
  {
    using namespace std::placeholders;

    this->action_server_ = rclcpp_action::create_server<Fibonacci>(
      this,
      "fibonacci",
      std::bind(&FibonacciActionServer::handle_goal, this, _1, _2),
      std::bind(&FibonacciActionServer::handle_cancel, this, _1),
      std::bind(&FibonacciActionServer::handle_accepted, this, _1));
  }

private:
  rclcpp_action::Server<Fibonacci>::SharedPtr action_server_;

  rclcpp_action::GoalResponse handle_goal(
    const rclcpp_action::GoalUUID & uuid,
    std::shared_ptr<const Fibonacci::Goal> goal)
  {
    RCLCPP_INFO(this->get_logger(), "Received goal request with order %d", goal->order);
    return rclcpp_action::GoalResponse::ACCEPT_AND_EXECUTE;
  }

  rclcpp_action::CancelResponse handle_cancel(
    const std::shared_ptr<GoalHandleFibonacci> goal_handle)
  {
    RCLCPP_INFO(this->get_logger(), "Received cancel request");
    return rclcpp_action::CancelResponse::ACCEPT;
  }

  void handle_accepted(const std::shared_ptr<GoalHandleFibonacci> goal_handle)
  {
    using namespace std::placeholders;
    // This needs to return quickly to avoid blocking the executor, so spin up a new thread
    std::thread{std::bind(&FibonacciActionServer::execute, this, _1), goal_handle}.detach();
  }

  void execute(const std::shared_ptr<GoalHandleFibonacci> goal_handle)
  {
    RCLCPP_INFO(this->get_logger(), "Executing goal");
    rclcpp::Rate loop_rate(1);
    const auto goal = goal_handle->get_goal();
    auto feedback = std::make_shared<Fibonacci::Feedback>();
    auto & sequence = feedback->sequence;
    auto result = std::make_shared<Fibonacci::Result>();

    sequence.push_back(0);
    sequence.push_back(1);

    for (int i = 1; (i < goal->order) && (rclcpp::ok()); ++i) {
      // Check if there is a cancel request
      if (goal_handle->is_canceling()) {
        result->sequence = sequence;
        goal_handle->canceled(result);
        RCLCPP_INFO(this->get_logger(), "Goal canceled");
        return;
      }
      // Update sequence
      sequence.push_back(sequence[i] + sequence[i - 1]);
      // Publish feedback
      goal_handle->publish_feedback(feedback);
      RCLCPP_INFO(this->get_logger(), "Publishing feedback: %" PRId64, sequence[i + 1]);

      loop_rate.sleep();
    }

    // Check if goal is done
    if (rclcpp::ok()) {
      result->sequence = sequence;
      goal_handle->succeed(result);
      RCLCPP_INFO(this->get_logger(), "Goal succeeded");
    }
  }
};

int main(int argc, char ** argv)
{
  rclcpp::init(argc, argv);
  auto action_server = std::make_shared<FibonacciActionServer>();
  rclcpp::spin(action_server);
  rclcpp::shutdown();
  return 0;
}
```

## 📌 ROS 2 Best Practices

### Quality of Service (QoS) Configuration

Proper QoS configuration is crucial for robust ROS 2 applications. Different topics require different QoS settings based on their purpose and criticality within the system:

**For sensor data topics:**
- Reliability: BEST_EFFORT for cameras (some dropped frames acceptable)
- Reliability: RELIABLE for LiDAR (no dropped messages acceptable)
- Durability: VOLATILE (newest messages only) for sensor streams
- History: KEEP_LAST with small depth to manage memory

**For command topics:**
- Reliability: RELIABLE to ensure commands reach actuators
- Durability: VOLATILE since old commands lose relevance
- Deadline: Appropriate for time-critical commands

**For status topics:**
- Reliability: RELIABLE to ensure safety-critical status information
- Durability: TRANSIENT_LOCAL to provide initial values to late-joining subscribers

### Node Design Principles

**Single Responsibility Principle**: Each node should perform a single, well-defined function to maintain modularity and ease of debugging.

**Error Handling**: Implement proper error handling and logging to ensure system reliability and facilitate debugging.

**Lifecycle Management**: Use ROS 2's lifecycle node interface for complex systems that require initialization, configuration, and cleanup phases.

**Resource Management**: Properly manage memory, file handles, and other resources to prevent leaks in long-running applications.

### Performance Optimization

**Message Serialization**: For high-frequency topics, consider using more efficient message formats or implementing custom serializers.

**Thread Management**: Use appropriate threading models - single-threaded executors for simple nodes, multi-threaded executors for complex nodes with multiple callbacks.

**Memory Management**: Reuse message objects when possible to reduce allocation overhead in high-frequency loops.

**Network Optimization**: Configure appropriate QoS policies to minimize network overhead while maintaining reliability requirements.

## 📌 Practical Exercises

### Exercise 1: Basic ROS 2 Publisher/Subscriber
**Duration**: 1-2 hours

**Objective**: Create a ROS 2 package with publisher and subscriber nodes that communicate sensor data.

**Requirements**:
1. Create a new ROS 2 package called `sensor_demo`
2. Implement a publisher node that publishes simulated sensor readings
3. Implement a subscriber node that processes and displays the sensor data
4. Use custom message types for the sensor data
5. Configure appropriate QoS settings for the communication

**Steps**:
1. Create package structure with dependencies
2. Define custom message types in `.msg` files
3. Implement publisher node with simulated sensor data
4. Implement subscriber node with data processing
5. Build and test the package
6. Analyze communication performance and QoS effects

### Exercise 2: Service-Based Robot Control
**Duration**: 2-3 hours

**Objective**: Implement a service-based control interface for a simulated robot.

**Requirements**:
1. Create a service definition for robot motion commands
2. Implement a service server that controls a simulated robot
3. Create a client node that sends motion commands
4. Handle service errors and timeouts gracefully
5. Implement safety checks and validation

**Steps**:
1. Define service interface for robot commands
2. Implement server with robot simulation
3. Create client with command interface
4. Add error handling and safety checks
5. Test service reliability and performance

### Exercise 3: Action-Based Navigation System
**Duration**: 3-4 hours

**Objective**: Implement an action-based navigation system for goal-oriented movement.

**Requirements**:
1. Create action definition for navigation goals
2. Implement action server with path planning
3. Implement action client with goal setting
4. Provide feedback during navigation
5. Support goal cancellation and preemption

**Steps**:
1. Define action interface for navigation
2. Implement path planning algorithm
3. Create action server with navigation logic
4. Implement action client with goal interface
5. Test with various navigation scenarios
6. Analyze performance and reliability

## 📌 Student Project: ROS 2 Communication Architecture

### Project: Multi-Robot Coordination System
**Duration**: 4-5 weeks

**Project Goal**: Develop a multi-robot coordination system using ROS 2's communication infrastructure to enable cooperative behavior between multiple robots.

**Deliverables**:
1. **System Architecture**:
   - Distributed ROS 2 system for multi-robot communication
   - Central coordination node for task assignment
   - Individual robot nodes with local decision-making
   - Communication protocols for robot-to-robot interaction
   - Visualization and monitoring interface

2. **Technical Implementation**:
   - Robust communication with appropriate QoS settings
   - State management for multiple robots
   - Task allocation and coordination algorithms
   - Failure detection and recovery mechanisms
   - Performance monitoring and logging

3. **Testing and Validation**:
   - Simulation-based testing with multiple robot models
   - Performance analysis under various load conditions
   - Communication reliability testing
   - Failure scenario testing
   - Scalability analysis with increasing robot count

**Technical Requirements**:
- ROS 2 Humble Hawksbill or newer
- Use of composition for node management where appropriate
- Proper QoS configuration for different communication patterns
- Implementation of health monitoring and error handling
- Use of ROS 2 tools for debugging and visualization (rqt, rviz2)

**Bonus Features** (optional for extra credit):
- Real hardware implementation with physical robots
- Machine learning integration for adaptive coordination
- Dynamic reconfiguration of coordination parameters
- Integration with navigation and manipulation capabilities

**Assessment Rubric**:
- Proper use of ROS 2 communication patterns (30%)
- System reliability and fault tolerance (25%)
- Performance and scalability (20%)
- Innovation in coordination approach (15%)
- Documentation and presentation quality (10%)