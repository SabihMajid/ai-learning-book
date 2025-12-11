---
title: 'Week 3-5: ROS 2 Fundamentals'
sidebar_position: 3
---

# Week 3-5: ROS 2 Fundamentals (12,000-15,000 words)

## Week 3: ROS 2 Architecture (4,000 words)

### History: ROS 1 vs ROS 2 (800 words)

The Robot Operating System (ROS) has been the de facto standard for robotics software development since its initial release in 2010. ROS 1 provided a flexible framework for writing robot software by offering a collection of tools, libraries, and conventions that simplified complex robot behavior development across diverse platforms.

ROS 1's architecture was built around a centralized master node that coordinated communication between nodes. This design worked well for single-robot applications and small distributed systems but faced significant limitations when scaling to multi-robot systems, real-time applications, and commercial deployments requiring robustness and security.

The original ROS architecture had several fundamental limitations:
- **Centralized communication**: The master node created a single point of failure
- **No real-time support**: Communication and processing lacked deterministic timing guarantees
- **Security concerns**: No built-in authentication, authorization, or encryption capabilities
- **Quality of Service (QoS) limitations**: No mechanism to ensure message delivery under varying network conditions
- **Multi-robot coordination**: Difficult to manage multiple robots due to master dependencies
- **Commercial deployment**: Not suitable for applications requiring reliability and security

ROS 2 was developed to address these fundamental limitations while preserving the productivity and flexibility that made ROS 1 popular. The rewrite focused on:
- Decentralized architecture eliminating the master node dependency
- Real-time capable framework with support for real-time operating systems
- Security framework with authentication, authorization, and encryption
- Quality of Service mechanisms for reliable communication
- Improved cross-platform support including Windows and macOS
- Better compliance with industrial standards

The transition from ROS 1 to ROS 2 represents more than a simple upgrade; it's a complete architectural redesign focused on production deployment, multi-robot systems, and integration with modern software engineering practices.

### DDS (Data Distribution Service) Middleware (400 words)

Data Distribution Service (DDS) serves as the middleware foundation for ROS 2, providing a standardized, robust, and scalable communication framework. DDS, standardized by the Object Management Group (OMG), implements a publish-subscribe pattern that enables real-time, reliable communication between distributed applications.

DDS operates without a centralized master, using a peer-to-peer discovery mechanism where nodes automatically find and communicate with each other. This decentralized approach eliminates single points of failure and enables robust multi-robot communication.

Key DDS features include:
- **Discovery Protocol**: Nodes automatically discover each other and their topics without manual configuration
- **Quality of Service (QoS)**: Configurable policies for reliability, durability, and performance
- **Real-time Capabilities**: Deterministic message delivery with bounded latency
- **Data-Centric Architecture**: Communication is based on data availability rather than node connections
- **Platform Independence**: Language and operating system agnostic communication
- **Security Extensions**: Built-in support for authentication, access control, and encryption

Different DDS implementations provide various features and performance characteristics. Popular implementations include:
- **Fast DDS**: Open-source implementation by eProsima, default in recent ROS 2 versions
- **Cyclone DDS**: Developed by Eclipse Foundation, known for efficiency
- **RTI Connext DDS**: Commercial implementation with extensive features
- **OpenSplice DDS**: Open-source implementation with advanced capabilities

ROS 2 leverages DDS's data-centric approach, where communication occurs based on topic names and data types rather than direct node-to-node connections. This enables flexible system architectures where publishers and subscribers can join and leave the network dynamically without disrupting communication.

### Real-time Capabilities (400 words)

ROS 2's real-time capabilities represent a significant advancement over ROS 1, making it suitable for safety-critical and timing-sensitive applications. Real-time operation requires deterministic behavior where system responses occur within guaranteed time bounds.

The real-time implementation in ROS 2 includes several key components:

**Real-time Scheduling**: ROS 2 supports real-time scheduling policies that ensure critical threads meet their deadlines. This includes support for SCHED_FIFO and SCHED_RR scheduling classes on Linux systems.

**Memory Management**: Real-time operation requires avoiding memory allocation during execution phases that must meet timing constraints. ROS 2 provides memory management tools that allow pre-allocation of communication buffers and message objects.

**Deterministic Communication**: DDS middleware provides deterministic message delivery through QoS policies that guarantee message reliability and timing characteristics.

**Real-time Operating System Support**: ROS 2 supports real-time operating systems including RT Linux, VxWorks, and Integrity. These systems provide microsecond-level scheduling precision.

**Thread Management**: ROS 2's executor framework allows fine-grained control over thread allocation and execution timing. Different executors (single-threaded, multi-threaded, or callback-group specific) provide flexibility in real-time system design.

**Timing Analysis Tools**: ROS 2 includes tools for analyzing timing properties and identifying potential timing violations in robot systems.

Real-time capabilities enable ROS 2 to support applications requiring precise timing such as:
- Controller loops for robot motion control
- Safety-critical systems with bounded response times
- Multi-robot coordination with synchronized timing
- Applications requiring deterministic behavior for certification purposes

### Security Improvements (400 words)

Security has been a critical consideration in ROS 2 design, addressing the lack of security features in ROS 1 that limited its use in commercial and industrial applications.

ROS 2's security framework includes:

**Authentication**: Ensures nodes are who they claim to be using X.509 certificates. Each node must present valid credentials before participating in the DDS network.

**Access Control**: Defines which nodes can access specific topics or services. Permissions are defined through security policies that specify allowed connections and operations.

**Encryption**: All communication between nodes is encrypted using industry-standard protocols. This protects sensitive data and prevents unauthorized access to robot systems.

**Secure Discovery**: The discovery process itself is secured to prevent unauthorized nodes from joining the network or learning about other nodes.

**Data Origin Authentication**: Ensures that data comes from authenticated sources and hasn't been tampered with during transmission.

**Secure Logging**: Security-relevant events are logged for auditing and forensic analysis.

The security implementation follows DDS Security specification, ensuring compatibility with other DDS-based systems. Security can be enabled selectively for specific nodes or applications, allowing mixed security configurations where appropriate.

Setting up security in ROS 2 involves:
1. Generating certificates and keys for each node
2. Creating security policy files defining permissions
3. Configuring ROS 2 to use security plugins
4. Managing certificate lifecycles and revocation

Security adds overhead to communication but provides essential protection for commercial, industrial, and safety-critical applications.

## Core Concepts (3,200 words)

### Nodes: The Building Blocks (800 words)

Nodes form the fundamental building blocks of ROS 2 applications, representing individual processes that perform specific computational tasks. Each node encapsulates functionality by combining algorithms, data processing, and communication interfaces into a cohesive unit.

In ROS 2, nodes are implemented as objects that inherit from the rclcpp::Node class (for C++) or rclpy.node.Node class (for Python). This object-oriented approach provides a clean interface for node creation, parameter management, and resource management.

**Node Structure**:
A typical ROS 2 node includes:
- **Node Declaration**: Inheritance from base Node class with name specification
- **Communication Interfaces**: Publishers, subscribers, services, and actions
- **Parameter Interface**: Dynamic configuration parameters
- **Timer Interface**: Periodic execution capabilities
- **Lifecycle Management**: Initialization and cleanup functions

**Node Lifecycle**:
Nodes in ROS 2 follow a well-defined lifecycle:
1. **Creation**: Node object is instantiated and basic resources allocated
2. **Configuration**: Parameters set and communication interfaces established
3. **Activation**: Node becomes fully operational and begins processing
4. **Execution**: Main computational loop and communication handling
5. **Deactivation**: Graceful shutdown with resource release
6. **Cleanup**: Final resource deallocation

**Node Communication**:
Nodes communicate through ROS 2's communication primitives:
- **Publishers**: Send messages to topics
- **Subscribers**: Receive messages from topics
- **Services**: Handle request-response communication
- **Actions**: Manage long-running goal-oriented tasks
- **Parameters**: Share configuration data dynamically

**Best Practices**:
- Keep nodes focused on single responsibilities
- Minimize resource sharing between nodes
- Implement proper error handling and recovery
- Use appropriate Quality of Service settings
- Follow naming conventions for easy identification

**Node Composition**:
ROS 2 supports node composition, allowing multiple nodes to run in the same process for improved performance and reduced communication overhead. This feature enables optimization of computational efficiency while maintaining architectural clarity.

### Node Lifecycle (600 words)

The node lifecycle in ROS 2 provides a standardized approach to managing node states during execution, enabling more reliable and predictable robot behavior. This lifecycle management is crucial for applications requiring high reliability and for complex multi-node systems.

**Standard Lifecycle States**:
- **Unconfigured**: Node created but not yet configured
- **Inactive**: Configured but not running user code
- **Active**: Fully operational and executing user code
- **Finalized**: Node has been shut down completely

**Transition Management**:
Lifecycle nodes can transition between these states through defined interfaces:
- **configure()**: Moves from unconfigured to inactive
- **activate()**: Moves from inactive to active
- **deactivate()**: Moves from active to inactive
- **cleanup()**: Moves from inactive to unconfigured
- **shutdown()**: Moves to finalized state

**Benefits of Lifecycle Management**:
- **Graceful Degradation**: Systems can respond appropriately to component failures
- **Resource Management**: Proper allocation and deallocation of resources
- **Configuration Control**: Systematic approach to parameter and resource configuration
- **Monitoring**: Clear visibility into component health and status
- **Recovery**: Standardized approaches to component restart and recovery

**Implementation Example**:
```cpp
#include "rclcpp_lifecycle/lifecycle_node.hpp"

class LifecycleExample : public rclcpp_lifecycle::LifecycleNode
{
public:
  LifecycleExample() : rclcpp_lifecycle::LifecycleNode("lifecycle_example") {}

  rclcpp_lifecycle::node_interfaces::LifecycleNodeInterface::CallbackReturn
  on_configure(const rclcpp_lifecycle::State & state)
  {
    RCLCPP_INFO(get_logger(), "LifecycleExample: on_configure");
    // Initialize resources and configure parameters
    return rclcpp_lifecycle::node_interfaces::LifecycleNodeInterface::CallbackReturn::SUCCESS;
  }

  rclcpp_lifecycle::node_interfaces::LifecycleNodeInterface::CallbackReturn
  on_activate(const rclcpp_lifecycle::State & state)
  {
    RCLCPP_INFO(get_logger(), "LifecycleExample: on_activate");
    // Start timers, activate subscriptions, etc.
    return rclcpp_lifecycle::node_interfaces::LifecycleNodeInterface::CallbackReturn::SUCCESS;
  }

  rclcpp_lifecycle::node_interfaces::LifecycleNodeInterface::CallbackReturn
  on_deactivate(const rclcpp_lifecycle::State & state)
  {
    RCLCPP_INFO(get_logger(), "LifecycleExample: on_deactivate");
    // Stop timers, deactivate subscriptions, etc.
    return rclcpp_lifecycle::node_interfaces::LifecycleNodeInterface::CallbackReturn::SUCCESS;
  }
};
```

**Use Cases**:
- **Safety Systems**: Critical components can be gracefully disabled when needed
- **Calibration Sequences**: Sensors can be configured and calibrated before activation
- **Maintenance Operations**: Components can be taken offline without system shutdown
- **Resource Optimization**: Components can be activated/deactivated based on operational needs

### Creating Your First Node (1000 words)

Creating your first ROS 2 node involves understanding the basic structure and implementing the essential components needed for communication and computation. This section provides a comprehensive guide to developing a functional ROS 2 node.

**C++ Node Example**:
```cpp
#include "rclcpp/rclcpp.hpp"
#include "std_msgs/msg/string.hpp"
#include "geometry_msgs/msg/twist.hpp"

class MinimalNode : public rclcpp::Node
{
public:
  MinimalNode() : Node("minimal_publisher_subscriber")
  {
    // Create publisher
    publisher_ = this->create_publisher<std_msgs::msg::String>("topic", 10);
    
    // Create subscriber
    subscription_ = this->create_subscription<std_msgs::msg::String>(
      "topic", 10,
      [this](const std_msgs::msg::String::SharedPtr msg) {
        RCLCPP_INFO(this->get_logger(), "I heard: '%s'", msg->data.c_str());
      });
    
    // Create timer for publishing messages
    timer_ = this->create_wall_timer(
      std::chrono::milliseconds(500), 
      std::bind(&MinimalNode::timer_callback, this));
  }

private:
  void timer_callback()
  {
    auto message = std_msgs::msg::String();
    message.data = "Hello, ROS 2! " + std::to_string(count_++);
    RCLCPP_INFO(this->get_logger(), "Publishing: '%s'", message.data.c_str());
    publisher_->publish(message);
  }
  
  rclcpp::TimerBase::SharedPtr timer_;
  rclcpp::Publisher<std_msgs::msg::String>::SharedPtr publisher_;
  rclcpp::Subscription<std_msgs::msg::String>::SharedPtr subscription_;
  size_t count_ = 0;
};

int main(int argc, char * argv[])
{
  rclcpp::init(argc, argv);
  rclcpp::spin(std::make_shared<MinimalNode>());
  rclcpp::shutdown();
  return 0;
}
```

**Python Node Example**:
```python
import rclpy
from rclpy.node import Node
from std_msgs.msg import String

class MinimalPublisher(Node):
    def __init__(self):
        super().__init__('minimal_publisher')
        self.publisher_ = self.create_publisher(String, 'topic', 10)
        timer_period = 0.5  # seconds
        self.timer = self.create_timer(timer_period, self.timer_callback)
        self.i = 0

    def timer_callback(self):
        msg = String()
        msg.data = 'Hello World: %d' % self.i
        self.publisher_.publish(msg)
        self.get_logger().info('Publishing: "%s"' % msg.data)
        self.i += 1

def main(args=None):
    rclpy.init(args=args)
    minimal_publisher = MinimalPublisher()
    rclpy.spin(minimal_publisher)
    minimal_publisher.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

**Creating a ROS 2 Package**:
To create a ROS 2 package for your node:
1. Navigate to your workspace source directory
2. Run: `ros2 pkg create --build-type ament_cmake <package_name>`
3. Add dependencies to package.xml
4. Modify CMakeLists.txt to include your source files
5. Build with: `colcon build --packages-select <package_name>`

**Package.xml Dependencies**:
```xml
<depend>rclcpp</depend>
<depend>std_msgs</depend>
<depend>geometry_msgs</depend>
<depend>rclpy</depend>
```

**CMakeLists.txt Configuration**:
```cmake
find_package(rclcpp REQUIRED)
find_package(std_msgs REQUIRED)

add_executable(minimal_publisher src/minimal_publisher.cpp)
ament_target_dependencies(minimal_publisher rclcpp std_msgs)

install(TARGETS minimal_publisher DESTINATION lib/${PROJECT_NAME})
```

### Code Example: Simple Python Node (800 words)

Let's create a comprehensive Python node that demonstrates various ROS 2 concepts including publishers, subscribers, services, and parameters.

```python
import rclpy
from rclpy.node import Node
from rclpy.qos import QoSProfile, ReliabilityPolicy, DurabilityPolicy
from std_msgs.msg import String
from sensor_msgs.msg import LaserScan
from geometry_msgs.msg import Twist
from example_interfaces.srv import AddTwoInts

class ComplexRobotNode(Node):
    """
    A comprehensive ROS 2 node that demonstrates multiple communication paradigms
    """
    
    def __init__(self):
        super().__init__('complex_robot_node')
        
        # Declare parameters with default values
        self.declare_parameter('robot_name', 'ros2_robot')
        self.declare_parameter('max_velocity', 0.5)
        self.declare_parameter('safety_distance', 1.0)
        
        # Get parameter values
        self.robot_name = self.get_parameter('robot_name').value
        self.max_velocity = self.get_parameter('max_velocity').value
        self.safety_distance = self.get_parameter('safety_distance').value
        
        # Set up QoS profiles for different types of communication
        # Reliable communication for critical data
        reliable_qos = QoSProfile(
            reliability=ReliabilityPolicy.RELIABLE,
            durability=DurabilityPolicy.VOLATILE,
            depth=10
        )
        
        # Best effort for sensor data where occasional packet loss is acceptable
        sensor_qos = QoSProfile(
            reliability=ReliabilityPolicy.BEST_EFFORT,
            durability=DurabilityPolicy.VOLATILE,
            depth=5
        )
        
        # Create publishers
        self.cmd_vel_pub = self.create_publisher(Twist, 'cmd_vel', reliable_qos)
        self.status_pub = self.create_publisher(String, 'status', reliable_qos)
        
        # Create subscribers
        self.laser_sub = self.create_subscription(
            LaserScan, 'scan', self.laser_callback, sensor_qos)
        self.command_sub = self.create_subscription(
            String, 'commands', self.command_callback, reliable_qos)
        
        # Create service server
        self.add_service = self.create_service(
            AddTwoInts, 'add_two_ints', self.add_two_ints_callback)
        
        # Create service client
        self.service_client = self.create_client(AddTwoInts, 'add_two_ints')
        
        # Create timer for periodic tasks
        self.timer = self.create_timer(0.1, self.control_loop)
        
        # Robot state variables
        self.laser_data = None
        self.robot_state = 'idle'
        self.target_velocity = Twist()
        self.emergency_stop = False
        
        # Log initialization
        self.get_logger().info(
            f'Robot node "{self.robot_name}" initialized with max velocity: {self.max_velocity}')
    
    def laser_callback(self, msg):
        """Process laser scan data"""
        self.laser_data = msg
        self.get_logger().debug(f'Laser scan received with {len(msg.ranges)} ranges')
        
        # Check for obstacles
        if self.laser_data is not None:
            min_distance = min(self.laser_data.ranges, default=float('inf'))
            if min_distance < self.safety_distance:
                self.emergency_stop = True
                self.get_logger().warn(f'Obstacle detected at {min_distance:.2f}m! Emergency stop activated.')
            else:
                self.emergency_stop = False
    
    def command_callback(self, msg):
        """Process incoming commands"""
        command = msg.data.lower()
        self.get_logger().info(f'Received command: {command}')
        
        if command == 'forward':
            self.set_forward_motion()
        elif command == 'stop':
            self.stop_motion()
        elif command == 'rotate':
            self.set_rotation_motion()
        elif command == 'test_service':
            self.call_service_async()
        else:
            self.get_logger().warn(f'Unknown command: {command}')
    
    def set_forward_motion(self):
        """Set robot to move forward"""
        self.robot_state = 'moving_forward'
        self.target_velocity.linear.x = self.max_velocity
        self.target_velocity.angular.z = 0.0
        self.get_logger().info(f'Setting forward motion at {self.max_velocity} m/s')
    
    def set_rotation_motion(self):
        """Set robot to rotate in place"""
        self.robot_state = 'rotating'
        self.target_velocity.linear.x = 0.0
        self.target_velocity.angular.z = 0.5  # rad/s
        self.get_logger().info('Setting rotation motion')
    
    def stop_motion(self):
        """Stop robot motion"""
        self.robot_state = 'idle'
        self.target_velocity.linear.x = 0.0
        self.target_velocity.angular.z = 0.0
        self.get_logger().info('Stopping robot motion')
    
    def control_loop(self):
        """Main control loop executed at 10 Hz"""
        # Check for emergency stop
        if self.emergency_stop:
            # Publish zero velocity immediately
            stop_cmd = Twist()
            self.cmd_vel_pub.publish(stop_cmd)
            self.status_pub.publish(String(data='emergency_stop'))
            return
        
        # Publish current velocity command
        self.cmd_vel_pub.publish(self.target_velocity)
        
        # Publish status
        status_msg = String()
        status_msg.data = f'{self.robot_name}:{self.robot_state}'
        self.status_pub.publish(status_msg)
    
    def add_two_ints_callback(self, request, response):
        """Service callback to add two integers"""
        result = request.a + request.b
        response.sum = result
        self.get_logger().info(f'Service: {request.a} + {request.b} = {result}')
        return response
    
    def call_service_async(self):
        """Call the add_two_ints service asynchronously"""
        if not self.service_client.wait_for_service(timeout_sec=1.0):
            self.get_logger().error('Service not available')
            return
        
        request = AddTwoInts.Request()
        request.a = 10
        request.b = 20
        
        future = self.service_client.call_async(request)
        future.add_done_callback(self.service_response_callback)
    
    def service_response_callback(self, future):
        """Handle service response"""
        try:
            response = future.result()
            self.get_logger().info(f'Service call result: {response.sum}')
        except Exception as e:
            self.get_logger().error(f'Service call failed: {e}')

def main(args=None):
    rclpy.init(args=args)
    
    node = ComplexRobotNode()
    
    try:
        rclcpp.spin(node)
    except KeyboardInterrupt:
        node.get_logger().info('Interrupted, shutting down...')
    finally:
        node.destroy_node()
        rclpy.shutdown()

if __name__ == '__main__':
    main()
```

### Topics: Publish/Subscribe Pattern (1200 words)

The publish/subscribe pattern forms the backbone of ROS 2 communication, enabling decoupled, asynchronous communication between nodes. This pattern allows multiple publishers to send data to multiple subscribers without direct dependencies between them.

**Topic Communication Fundamentals**:
Topics in ROS 2 implement a one-to-many communication model where publishers send messages to topics and multiple subscribers can receive those messages simultaneously. This decoupling allows for flexible system architectures where nodes can join or leave the network without affecting other components.

**Message Types**:
ROS 2 provides numerous predefined message types for common data types:
- **std_msgs**: Basic data types like String, Int32, Float64, Bool
- **geometry_msgs**: Geometric primitives like Point, Pose, Twist
- **sensor_msgs**: Sensor data like LaserScan, Image, PointCloud2
- **nav_msgs**: Navigation-specific messages like Odometry, Path
- **action_msgs**: Action-specific messages for goal-oriented tasks

Custom message types can be defined using the `.msg` file format, which specifies field names and types in a simple text format.

**Quality of Service (QoS) Settings**:
QoS settings allow fine-tuning communication behavior to meet specific application requirements:

**Reliability Policy**:
- **RELIABLE**: All messages are guaranteed to be delivered or an error is reported
- **BEST_EFFORT**: Messages may be lost, but the system operates as quickly as possible

**Durability Policy**:
- **VOLATILE**: Only future subscribers receive messages
- **TRANSIENT_LOCAL**: Subscribers receive the most recent value for the topic even if they weren't active when it was published

**History Policy**:
- **KEEP_LAST**: Maintain a fixed number of most recent messages
- **KEEP_ALL**: Maintain all messages (limited by available memory)

**Depth Parameter**:
Specifies the number of messages to store in the queue when using KEEP_LAST history policy.

**Publisher Implementation**:
```cpp
#include "rclcpp/rclcpp.hpp"
#include "std_msgs/msg/string.hpp"

class PublisherExample : public rclcpp::Node
{
public:
  PublisherExample() : Node("publisher_example")
  {
    // Create publisher with default QoS
    publisher_ = this->create_publisher<std_msgs::msg::String>("topic", 10);
    
    // Create publisher with custom QoS
    auto qos = rclcpp::QoS(10);
    qos.reliability(RMW_QOS_POLICY_RELIABILITY_RELIABLE);
    qos.durability(RMW_QOS_POLICY_DURABILITY_TRANSIENT_LOCAL);
    
    custom_publisher_ = this->create_publisher<std_msgs::msg::String>("custom_topic", qos);
    
    // Timer for periodic publishing
    timer_ = this->create_wall_timer(
      std::chrono::milliseconds(500),
      std::bind(&PublisherExample::timer_callback, this));
  }

private:
  void timer_callback()
  {
    auto message = std_msgs::msg::String();
    message.data = "Hello from publisher " + std::to_string(count_++);
    publisher_->publish(message);
    
    if (count_ % 2 == 0) {
      // Publish to custom topic on even counts
      custom_publisher_->publish(message);
    }
  }
  
  rclcpp::TimerBase::SharedPtr timer_;
  rclcpp::Publisher<std_msgs::msg::String>::SharedPtr publisher_;
  rclcpp::Publisher<std_msgs::msg::String>::SharedPtr custom_publisher_;
  size_t count_ = 0;
};
```

**Subscriber Implementation**:
```cpp
#include "rclcpp/rclcpp.hpp"
#include "std_msgs/msg/string.hpp"

class SubscriberExample : public rclcpp::Node
{
public:
  SubscriberExample() : Node("subscriber_example")
  {
    // Create subscriber with default QoS
    subscription_ = this->create_subscription<std_msgs::msg::String>(
      "topic", 10,
      [this](const std_msgs::msg::String::SharedPtr msg) {
        RCLCPP_INFO(this->get_logger(), "Received: '%s'", msg->data.c_str());
      });
    
    // Create subscriber with custom QoS
    auto qos = rclcpp::QoS(10);
    qos.reliability(RMW_QOS_POLICY_RELIABILITY_BEST_EFFORT);
    custom_subscription_ = this->create_subscription<std_msgs::msg::String>(
      "custom_topic", qos,
      [this](const std_msgs::msg::String::SharedPtr msg) {
        RCLCPP_INFO(this->get_logger(), "Custom topic received: '%s'", msg->data.c_str());
      });
  }

private:
  rclcpp::Subscription<std_msgs::msg::String>::SharedPtr subscription_;
  rclcpp::Subscription<std_msgs::msg::String>::SharedPtr custom_subscription_;
};
```

**Advanced Topic Features**:
- **Message Filters**: Process messages based on content or timing criteria
- **Throttling**: Limit message rate to reduce processing overhead
- **Latch Topics**: Maintain last value for new subscribers
- **Topic Remapping**: Rename topics at runtime for system flexibility

**Performance Considerations**:
- Choose appropriate QoS settings for your application's requirements
- Use appropriate queue depths to balance memory usage and message delivery
- Consider transport-level features like shared memory for high-bandwidth communication
- Monitor network utilization for distributed systems

### Message Types (400 words)

ROS 2 message types provide standardized data structures for communication between nodes. These types ensure compatibility and efficient data exchange across the distributed system.

**Standard Message Categories**:
- **Basic Types**: std_msgs contains fundamental data types including Int8/16/32/64, UInt8/16/32/64, Float32/64, String, Bool, and ColorRGBA.

- **Geometric Types**: geometry_msgs provides representations for spatial relationships including Point, Vector3, Pose, Twist, Wrench, and Transform.

- **Sensor Types**: sensor_msgs defines structures for common sensor data like Image, LaserScan, PointCloud2, Imu, JointState, and BatteryState.

- **Navigation Types**: nav_msgs includes Odometry, Path, OccupancyGrid, and MapMetaData for navigation and mapping applications.

- **Custom Message Generation**: Users can define custom message types using the .msg file format, which automatically generates language-specific implementations.

**Message Definition Example**:
```
# CustomRobotState.msg
string robot_name
float64[3] position  # x, y, theta
float64[3] velocity  # linear, angular
bool emergency_stop
uint8 state
```

**Best Practices**:
- Use existing standard message types when possible
- Keep custom messages simple and focused
- Consider bandwidth when designing message structures
- Use appropriate data types for precision requirements
- Document message fields clearly
- Version messages appropriately for backward compatibility

### Quality of Service (QoS) (400 words)

Quality of Service (QoS) policies in ROS 2 provide fine-grained control over communication behavior, allowing developers to optimize for specific application requirements like reliability, latency, bandwidth, and resource usage.

QoS settings are particularly important in real-time systems, safety-critical applications, and distributed systems where network conditions may vary.

**Reliability Policy** governs message delivery guarantees:
- RELIABLE ensures all messages are delivered or an error is reported
- BEST_EFFORT allows message loss but optimizes for delivery speed

**Durability Policy** determines message persistence:
- VOLATILE means only future subscribers receive messages
- TRANSIENT_LOCAL ensures the latest message is available to late-joining subscribers

**History Policy** controls message queue management:
- KEEP_LAST maintains a fixed number of most recent messages
- KEEP_ALL attempts to maintain all messages (limited by memory)

**Liveliness Policy** defines how node activity is tracked:
- AUTOMATIC uses the underlying DDS implementation
- MANUAL_BY_TOPIC allows explicit liveliness announcements

**Depth Parameter** specifies how many messages to store in the queue when using KEEP_LAST.

QoS matching between publishers and subscribers determines if they can communicate. If QoS policies are incompatible, communication will fail gracefully with appropriate error messages.

For distributed systems, QoS settings must be carefully selected to account for network characteristics. High-latency networks may require BEST_EFFORT reliability, while safety-critical systems demand RELIABLE delivery with appropriate durability settings.

### Code Example: Publisher and Subscriber (1200 words)

Let's implement a comprehensive example that demonstrates publisher/subscriber communication with various QoS configurations and practical considerations for a robot navigation system.

```python
import rclpy
from rclpy.node import Node
from rclpy.qos import QoSProfile, ReliabilityPolicy, DurabilityPolicy, HistoryPolicy
from geometry_msgs.msg import Twist, PoseStamped
from sensor_msgs.msg import LaserScan, Image
from std_msgs.msg import String, Header
import time

class NavigationSystemNode(Node):
    """
    A comprehensive navigation system demonstrating various publisher/subscriber patterns
    """
    
    def __init__(self):
        super().__init__('navigation_system')
        
        # Declare parameters
        self.declare_parameter('robot_name', 'turtlebot')
        self.declare_parameter('max_linear_vel', 0.5)
        self.declare_parameter('max_angular_vel', 1.0)
        self.declare_parameter('safety_distance', 0.5)
        
        self.robot_name = self.get_parameter('robot_name').value
        self.max_linear_vel = self.get_parameter('max_linear_vel').value
        self.max_angular_vel = self.get_parameter('max_angular_vel').value
        self.safety_distance = self.get_parameter('safety_distance').value
        
        # Define various QoS profiles for different use cases
        # High-reliability QoS for critical navigation commands
        self.critical_qos = QoSProfile(
            reliability=ReliabilityPolicy.RELIABLE,
            durability=DurabilityPolicy.VOLATILE,
            history=HistoryPolicy.KEEP_LAST,
            depth=1
        )
        
        # Best-effort QoS for sensor data where occasional loss is acceptable
        self.sensor_qos = QoSProfile(
            reliability=ReliabilityPolicy.BEST_EFFORT,
            durability=DurabilityPolicy.VOLATILE,
            history=HistoryPolicy.KEEP_LAST,
            depth=5
        )
        
        # Transient local QoS for state information that new subscribers should receive
        self.state_qos = QoSProfile(
            reliability=ReliabilityPolicy.RELIABLE,
            durability=DurabilityPolicy.TRANSIENT_LOCAL,
            history=HistoryPolicy.KEEP_LAST,
            depth=1
        )
        
        # Create publishers for different types of data
        self.cmd_vel_publisher = self.create_publisher(
            Twist, 'cmd_vel', self.critical_qos)
        self.navigation_status_publisher = self.create_publisher(
            String, 'navigation_status', self.critical_qos)
        self.pose_publisher = self.create_publisher(
            PoseStamped, 'current_pose', self.state_qos)
        
        # Create subscribers for sensor data
        self.laser_subscription = self.create_subscription(
            LaserScan, 'scan', self.laser_callback, self.sensor_qos)
        self.image_subscription = self.create_subscription(
            Image, 'camera/image_raw', self.image_callback, self.sensor_qos)
        self.goal_subscription = self.create_subscription(
            PoseStamped, 'navigation_goal', self.goal_callback, self.critical_qos)
        
        # Timer for main navigation loop
        self.nav_timer = self.create_timer(0.05, self.navigation_loop)  # 20 Hz
        
        # System state
        self.laser_data = None
        self.goal_pose = None
        self.current_pose = None
        self.navigation_active = False
        self.obstacle_detected = False
        self.emergency_stop = False
        self.last_update_time = time.time()
        
        self.get_logger().info(
            f'Navigation system for {self.robot_name} initialized')
    
    def laser_callback(self, msg):
        """Process laser scan data for obstacle detection and navigation planning"""
        self.laser_data = msg
        self.get_logger().debug(f'Laser scan: {len(msg.ranges)} ranges received')
        
        # Analyze the laser scan for obstacles
        self.analyze_obstacles()
    
    def image_callback(self, msg):
        """Process camera data for visual navigation assistance"""
        # In a real implementation, this would perform image processing
        # For this example, we just log that we received an image
        self.get_logger().debug(
            f'Image received: {msg.width}x{msg.height}, encoding: {msg.encoding}')
    
    def goal_callback(self, msg):
        """Process navigation goal from external source"""
        self.goal_pose = msg
        self.navigation_active = True
        self.get_logger().info(
            f'New navigation goal received: ({msg.pose.position.x:.2f}, '
            f'{msg.pose.position.y:.2f})')
    
    def analyze_obstacles(self):
        """Analyze laser scan data to detect obstacles and determine safe navigation"""
        if self.laser_data is None:
            return
        
        # Check for obstacles in front of robot (forward 90 degrees)
        ranges = self.laser_data.ranges
        num_ranges = len(ranges)
        
        # Define forward sector (front 90 degrees)
        start_idx = num_ranges // 2 - num_ranges // 8  # -22.5 degrees
        end_idx = num_ranges // 2 + num_ranges // 8    # +22.5 degrees
        
        # Adjust for circular scan
        forward_ranges = []
        for i in range(start_idx, end_idx):
            if 0 <= i < len(ranges) and ranges[i] != float('inf') and ranges[i] > 0:
                forward_ranges.append(ranges[i])
        
        if forward_ranges:
            min_distance = min(forward_ranges) if forward_ranges else float('inf')
            
            if min_distance < self.safety_distance:
                self.obstacle_detected = True
                self.get_logger().warn(
                    f'Obstacle detected at {min_distance:.2f}m, '
                    f'less than safety distance {self.safety_distance}m!')
            else:
                self.obstacle_detected = False
        else:
            # No valid range data in front - assume clear
            self.obstacle_detected = False
    
    def navigation_loop(self):
        """Main navigation control loop running at 20 Hz"""
        current_time = time.time()
        
        # Stop if emergency stop is active
        if self.emergency_stop:
            self.stop_robot()
            self.publish_status('emergency_stop')
            return
        
        # If we have a goal and no obstacles, navigate toward it
        if self.navigation_active and self.goal_pose and not self.obstacle_detected:
            cmd_vel = self.calculate_navigation_command()
            self.cmd_vel_publisher.publish(cmd_vel)
            self.publish_status('navigating')
        elif self.obstacle_detected:
            # Stop robot if obstacle is detected
            self.stop_robot()
            self.publish_status('obstacle_detected')
        else:
            # Otherwise, stop robot
            self.stop_robot()
            self.publish_status('idle')
        
        # Update current pose (in a real system, this would come from localization)
        if self.current_pose is None:
            self.current_pose = PoseStamped()
            self.current_pose.header.frame_id = 'map'
        
        self.current_pose.header.stamp = self.get_clock().now().to_msg()
        
        # Publish current pose with transient local QoS so new subscribers get current state
        self.pose_publisher.publish(self.current_pose)
        
        # Log at reduced rate to reduce console spam
        if current_time - self.last_update_time > 1.0:  # Every second
            self.get_logger().info(
                f'Navigation: active={self.navigation_active}, '
                f'obstacle={self.obstacle_detected}')
            self.last_update_time = current_time
    
    def calculate_navigation_command(self):
        """Calculate velocity command to move toward the goal"""
        if not self.goal_pose:
            # Return zero velocity if no goal
            cmd_vel = Twist()
            cmd_vel.linear.x = 0.0
            cmd_vel.angular.z = 0.0
            return cmd_vel
        
        # Simple proportional controller (in a real system, this would be more sophisticated)
        cmd_vel = Twist()
        
        # Calculate distance to goal (simplified - assumes current pose is at origin)
        dist_to_goal = (
            self.goal_pose.pose.position.x**2 + 
            self.goal_pose.pose.position.y**2)**0.5
        
        # Move forward if far from goal, stop when close
        if dist_to_goal > 0.2:  # 20cm threshold
            cmd_vel.linear.x = min(self.max_linear_vel * 0.5, 0.3)  # Move at 0.3 m/s
            cmd_vel.angular.z = 0.0  # Simplified - no rotation in this example
        else:
            cmd_vel.linear.x = 0.0
            cmd_vel.angular.z = 0.0
            # Arrived at goal - stop navigation
            self.navigation_active = False
            self.get_logger().info('Goal reached!')
        
        return cmd_vel
    
    def stop_robot(self):
        """Publish zero velocity to stop robot"""
        stop_cmd = Twist()
        stop_cmd.linear.x = 0.0
        stop_cmd.angular.z = 0.0
        self.cmd_vel_publisher.publish(stop_cmd)
    
    def publish_status(self, status):
        """Publish navigation status"""
        status_msg = String()
        status_msg.data = status
        self.navigation_status_publisher.publish(status_msg)

class SensorPublisherNode(Node):
    """
    A node that publishes sensor data to demonstrate the subscriber side
    """
    
    def __init__(self):
        super().__init__('sensor_publisher')
        
        # Create publishers for sensor data
        self.laser_publisher = self.create_publisher(
            LaserScan, 'scan', 10)
        self.image_publisher = self.create_publisher(
            Image, 'camera/image_raw', 10)
        
        # Timers for publishing sensor data
        self.laser_timer = self.create_timer(0.1, self.publish_laser_scan)  # 10 Hz
        self.image_timer = self.create_timer(1.0, self.publish_image_data)  # 1 Hz
        
        self.laser_seq = 0
        self.image_seq = 0
        
        self.get_logger().info('Sensor publisher initialized')
    
    def publish_laser_scan(self):
        """Publish simulated laser scan data"""
        msg = LaserScan()
        
        # Fill header
        msg.header.stamp = self.get_clock().now().to_msg()
        msg.header.frame_id = 'laser_frame'
        
        # Set laser scan parameters
        msg.angle_min = -1.57  # -90 degrees
        msg.angle_max = 1.57   # 90 degrees
        msg.angle_increment = 0.01  # ~0.57 degrees per reading
        msg.time_increment = 0.0
        msg.scan_time = 0.1
        msg.range_min = 0.1
        msg.range_max = 10.0
        
        # Calculate number of ranges
        num_ranges = int((msg.angle_max - msg.angle_min) / msg.angle_increment) + 1
        msg.ranges = [5.0] * num_ranges  # Simulate 5m range to obstacle-free environment
        
        # Add some variation to make it more realistic
        import math
        for i in range(num_ranges):
            angle = msg.angle_min + i * msg.angle_increment
            # Simulate a wall at 2m distance at 0 degrees
            distance = 2.0 + 0.1 * math.sin(angle * 5)  # Add small variations
            msg.ranges[i] = distance
        
        self.laser_publisher.publish(msg)
        self.laser_seq += 1
        self.get_logger().debug(f'Published laser scan #{self.laser_seq}')
    
    def publish_image_data(self):
        """Publish simulated image data"""
        msg = Image()
        
        # Fill header
        msg.header.stamp = self.get_clock().now().to_msg()
        msg.header.frame_id = 'camera_frame'
        
        # Set image parameters
        msg.height = 480
        msg.width = 640
        msg.encoding = 'rgb8'
        msg.is_bigendian = False
        msg.step = msg.width * 3  # 3 bytes per pixel for RGB
        msg.data = [0] * (msg.height * msg.step)  # Initialize with zeros
        
        self.image_publisher.publish(msg)
        self.image_seq += 1
        self.get_logger().debug(f'Published image #{self.image_seq}')

def main(args=None):
    rclpy.init(args=args)
    
    # Create both nodes in separate threads to demonstrate communication
    nav_node = NavigationSystemNode()
    sensor_node = SensorPublisherNode()
    
    # Spin both nodes
    try:
        # Use MultiThreadedExecutor to handle both nodes in one process
        from rclpy.executors import MultiThreadedExecutor
        executor = MultiThreadedExecutor()
        executor.add_node(nav_node)
        executor.add_node(sensor_node)
        
        try:
            executor.spin()
        except KeyboardInterrupt:
            nav_node.get_logger().info('Navigation node interrupted')
            sensor_node.get_logger().info('Sensor node interrupted')
    finally:
        nav_node.destroy_node()
        sensor_node.destroy_node()
        rclpy.shutdown()

if __name__ == '__main__':
    main()
```

### Services: Request/Response Pattern (800 words)

Services in ROS 2 implement a request/response communication pattern, suitable for synchronous operations where a client sends a request and waits for a specific response. This pattern is ideal for operations that have a clear start and end, such as configuration changes, calculations, or state queries.

**Service Architecture**:
The service pattern involves two main components:
- **Service Server**: Provides the service and processes requests
- **Service Client**: Sends requests to the server and receives responses

**When to Use Services**:
- Configuration operations that require immediate confirmation
- Computational tasks that return results
- State queries that need current information
- Operations that should complete before continuation

**Service Message Types**:
Services use special message types with both request and response components. The structure defines the data that clients send to servers and the data that servers return to clients.

**Service Implementation**:
```cpp
#include "rclcpp/rclcpp.hpp"
#include "example_interfaces/srv/add_two_ints.hpp"

class ServiceServer : public rclcpp::Node
{
public:
  ServiceServer() : Node("service_server")
  {
    // Create service server
    service_ = this->create_service<example_interfaces::srv::AddTwoInts>(
      "add_two_ints",
      [this](const example_interfaces::srv::AddTwoInts::Request::SharedPtr request,
             example_interfaces::srv::AddTwoInts::Response::SharedPtr response) {
        response->sum = request->a + request->b;
        RCLCPP_INFO(this->get_logger(), "Request: %ld + %ld = %ld",
                  request->a, request->b, response->sum);
      });
  }

private:
  rclcpp::Service<example_interfaces::srv::AddTwoInts>::SharedPtr service_;
};
```

**Service Client Implementation**:
```cpp
#include "rclcpp/rclcpp.hpp"
#include "example_interfaces/srv/add_two_ints.hpp"

class ServiceClient : public rclcpp::Node
{
public:
  ServiceClient() : Node("service_client")
  {
    client_ = this->create_client<example_interfaces::srv::AddTwoInts>("add_two_ints");
    
    // Wait for service to be available
    while (!client_->wait_for_service(std::chrono::seconds(1))) {
      if (!rclcpp::ok()) {
        RCLCPP_ERROR(this->get_logger(), "Interrupted while waiting for service");
        return;
      }
      RCLCPP_INFO(this->get_logger(), "Service not available, waiting again...");
    }
    
    // Create timer to call service periodically
    timer_ = this->create_wall_timer(
      std::chrono::seconds(2),
      std::bind(&ServiceClient::call_service, this));
  }

private:
  void call_service()
  {
    auto request = std::make_shared<example_interfaces::srv::AddTwoInts::Request>();
    request->a = count_++;
    request->b = 10;
    
    auto future = client_->async_send_request(request);
    future.wait();  // In real applications, use callbacks for non-blocking behavior
    
    if (future.valid()) {
      RCLCPP_INFO(this->get_logger(), "Result: %ld + 10 = %ld",
                request->a, future.get()->sum);
    } else {
      RCLCPP_ERROR(this->get_logger(), "Service call failed");
    }
  }
  
  rclcpp::Client<example_interfaces::srv::AddTwoInts>::SharedPtr client_;
  rclcpp::TimerBase::SharedPtr timer_;
  int count_ = 1;
};
```

**Service Best Practices**:
- Use services for operations that should complete before continuation
- Avoid long-running operations that would block other clients
- Implement proper error handling and timeout mechanisms
- Consider using actions for long-running tasks instead of services

### When to Use Services vs Topics (400 words)

Understanding when to use services versus topics is crucial for designing effective ROS 2 systems. The choice depends on the nature of the communication required:

**Use Services When**:
- You need a direct request-response interaction
- The operation has a clear beginning and end
- You require immediate feedback on operation success/failure
- The operation is idempotent (safe to repeat)
- You're performing calculations or queries
- You need to configure or control a specific node
- The operation should block until completion

**Use Topics When**:
- You need asynchronous, continuous data flow
- The data is time-series in nature (sensors, states)
- Multiple subscribers need the same information
- The communication is decoupled in time
- You're broadcasting information to multiple nodes
- The data rate is high
- You need real-time streaming of information

**Hybrid Approaches**:
Many systems combine both patterns effectively. For example, a navigation system might use topics for continuous sensor data and robot state, while using services for path planning requests or goal setting.

The choice between services and topics can significantly impact system performance and reliability. Services provide immediate responses but can block the system, while topics offer asynchronous communication but require additional mechanisms for acknowledgment and error handling.

### Synchronous Communication (400 words)

Synchronous communication in ROS 2 services follows a classic request-response pattern where the client sends a request and waits for a response before proceeding. This approach is appropriate for operations that must complete before the client can continue.

**Synchronous Client Example**:
```cpp
auto request = std::make_shared<ServiceType::Request>();
request->parameter = value;

auto future = client->async_send_request(request);
future.wait();  // Block until response received

if (future.valid()) {
    auto response = future.get();
    // Process response
} else {
    // Handle error
}
```

**Advantages**:
- Simple programming model
- Clear operation flow
- Immediate feedback when operation completes
- Easy error handling

**Disadvantages**:
- Client is blocked during service call
- Potential for deadlocks if not designed carefully
- Not suitable for long-running operations
- Can create bottlenecks in high-throughput scenarios

**Asynchronous Alternative**:
For non-blocking operations, ROS 2 supports asynchronous service calls using callbacks:

```cpp
auto future = client->async_send_request(
    request,
    [this](rclcpp::Client<ServiceType>::SharedFuture future_result) {
        // This callback is executed when response is received
        auto response = future_result.get();
        // Process response
    });
```

### Code Example: Service Client and Server (1000 words)

```python
import rclpy
from rclpy.node import Node
from rclpy.callback_groups import ReentrantCallbackGroup
from rclpy.executors import MultiThreadedExecutor
from example_interfaces.srv import AddTwoInts, SetBool
from geometry_msgs.msg import Point, Pose
from nav_msgs.srv import GetPlan
from nav_msgs.msg import Path
from std_msgs.msg import String
import threading
import time
from typing import Optional

class NavigationServicesServer(Node):
    """
    A comprehensive service server for navigation operations
    """
    
    def __init__(self):
        super().__init__('navigation_services_server')
        
        # Create services with different callback groups for concurrent handling
        self.callback_group = ReentrantCallbackGroup()
        
        # Basic calculation service
        self.add_service = self.create_service(
            AddTwoInts, 
            'add_two_ints', 
            self.add_two_ints_callback,
            callback_group=self.callback_group)
        
        # Navigation planning service
        self.plan_service = self.create_service(
            GetPlan,
            'plan_path',
            self.plan_path_callback,
            callback_group=self.callback_group)
        
        # Robot control service
        self.control_service = self.create_service(
            SetBool,
            'robot_control',
            self.robot_control_callback,
            callback_group=self.callback_group)
        
        # Publishers for status updates
        self.status_publisher = self.create_publisher(String, 'robot_status', 10)
        
        self.is_robot_active = False
        self.get_logger().info('Navigation Services Server initialized')
    
    def add_two_ints_callback(
        self, 
        request: AddTwoInts.Request, 
        response: AddTwoInts.Response
    ) -> AddTwoInts.Response:
        """Calculate sum of two integers"""
        self.get_logger().info(f'Service: Calculating {request.a} + {request.b}')
        
        # Simulate some processing time
        time.sleep(0.01)
        
        response.sum = request.a + request.b
        self.get_logger().info(f'Service: Result is {response.sum}')
        
        return response
    
    def plan_path_callback(
        self, 
        request: GetPlan.Request, 
        response: GetPlan.Response
    ) -> GetPlan.Response:
        """Generate a path from start to goal"""
        self.get_logger().info(
            f'Path planning request: Start({request.start.pose.position.x:.2f}, '
            f'{request.start.pose.position.y:.2f}) to Goal({request.goal.pose.position.x:.2f}, '
            f'{request.goal.pose.position.y:.2f})')
        
        # Validate start and goal positions
        if (request.start.pose.position.x == request.goal.pose.position.x and
            request.start.pose.position.y == request.goal.pose.position.y):
            self.get_logger().warn('Start and goal positions are identical')
            response.plan.poses = []  # Return empty path
            return response
        
        # Generate a simple linear path (in real system, this would be sophisticated path planning)
        # For this example, create a path with 10 intermediate points
        response.plan.poses = []
        steps = 10
        
        start_pos = request.start.pose.position
        goal_pos = request.goal.pose.position
        
        for i in range(steps + 1):
            progress = i / steps
            intermediate_point = Point()
            intermediate_point.x = start_pos.x + (goal_pos.x - start_pos.x) * progress
            intermediate_point.y = start_pos.y + (goal_pos.y - start_pos.y) * progress
            intermediate_point.z = 0.0  # Assume 2D navigation
            
            # Create pose for this point
            pose = Pose()
            pose.position = intermediate_point
            # In a real system, orientation would be calculated based on direction of travel
            pose.orientation.w = 1.0  # Default orientation
            
            response.plan.poses.append(pose)
        
        self.get_logger().info(
            f'Path planning completed with {len(response.plan.poses)} waypoints')
        
        return response
    
    def robot_control_callback(
        self, 
        request: SetBool.Request, 
        response: SetBool.Response
    ) -> SetBool.Response:
        """Handle robot activation/deactivation requests"""
        if request.data:
            self.get_logger().info('Activating robot')
            self.is_robot_active = True
            response.success = True
            response.message = 'Robot activated successfully'
            
            # Publish status update
            status_msg = String()
            status_msg.data = 'active'
            self.status_publisher.publish(status_msg)
        else:
            self.get_logger().info('Deactivating robot')
            self.is_robot_active = False
            response.success = True
            response.message = 'Robot deactivated successfully'
            
            # Publish status update
            status_msg = String()
            status_msg.data = 'inactive'
            self.status_publisher.publish(status_msg)
        
        return response

class NavigationServicesClient(Node):
    """
    Client that uses the navigation services
    """
    
    def __init__(self):
        super().__init__('navigation_services_client')
        
        # Create clients for different services
        self.add_client = self.create_client(AddTwoInts, 'add_two_ints')
        self.plan_client = self.create_client(GetPlan, 'plan_path')
        self.control_client = self.create_client(SetBool, 'robot_control')
        
        # Wait for services to be available
        self.wait_for_services()
        
        # Create timer to run service tests
        self.test_timer = self.create_timer(3.0, self.run_tests)
        self.test_step = 0
        
        self.get_logger().info('Navigation Services Client initialized')
    
    def wait_for_services(self):
        """Wait for all services to become available"""
        services_to_check = [
            (self.add_client, 'add_two_ints'),
            (self.plan_client, 'plan_path'),
            (self.control_client, 'robot_control')
        ]
        
        for client, service_name in services_to_check:
            self.get_logger().info(f'Waiting for service {service_name}...')
            while not client.wait_for_service(timeout_sec=1.0):
                self.get_logger().info(f'Service {service_name} not available, waiting...')
        
        self.get_logger().info('All services are available')
    
    def run_tests(self):
        """Run a series of service tests"""
        if self.test_step == 0:
            self.test_calculation_service()
        elif self.test_step == 1:
            self.test_robot_control_service()
        elif self.test_step == 2:
            self.test_path_planning_service()
        elif self.test_step == 3:
            self.test_robot_deactivation()
        
        self.test_step += 1
        if self.test_step > 3:  # Reset after all tests complete
            self.test_step = 0
    
    def test_calculation_service(self):
        """Test the integer addition service"""
        self.get_logger().info('Testing calculation service...')
        
        request = AddTwoInts.Request()
        request.a = 15
        request.b = 25
        
        # Send request asynchronously
        future = self.add_client.call_async(request)
        future.add_done_callback(self.calculation_response_callback)
    
    def calculation_response_callback(self, future):
        """Handle calculation service response"""
        try:
            response = future.result()
            self.get_logger().info(f'Calculation result: {response.sum}')
        except Exception as e:
            self.get_logger().error(f'Calculation service call failed: {e}')
    
    def test_robot_control_service(self):
        """Test robot activation service"""
        self.get_logger().info('Testing robot activation service...')
        
        request = SetBool.Request()
        request.data = True  # Activate robot
        
        future = self.control_client.call_async(request)
        future.add_done_callback(self.control_response_callback)
    
    def test_robot_deactivation(self):
        """Test robot deactivation service"""
        self.get_logger().info('Testing robot deactivation service...')
        
        request = SetBool.Request()
        request.data = False  # Deactivate robot
        
        future = self.control_client.call_async(request)
        future.add_done_callback(self.control_response_callback)
    
    def control_response_callback(self, future):
        """Handle control service response"""
        try:
            response = future.result()
            status = "SUCCESS" if response.success else "FAILED"
            self.get_logger().info(f'Control service response: {status} - {response.message}')
        except Exception as e:
            self.get_logger().error(f'Control service call failed: {e}')
    
    def test_path_planning_service(self):
        """Test path planning service"""
        self.get_logger().info('Testing path planning service...')
        
        request = GetPlan.Request()
        
        # Set start position
        request.start.pose.position.x = 0.0
        request.start.pose.position.y = 0.0
        request.start.pose.position.z = 0.0
        
        # Set goal position
        request.goal.pose.position.x = 5.0
        request.goal.pose.position.y = 3.0
        request.goal.pose.position.z = 0.0
        
        # Set tolerance (not used in our simple implementation)
        request.tolerance = 0.1
        
        future = self.plan_client.call_async(request)
        future.add_done_callback(self.planning_response_callback)
    
    def planning_response_callback(self, future):
        """Handle path planning service response"""
        try:
            response = future.result()
            if response.plan.poses:
                self.get_logger().info(
                    f'Path planning successful: {len(response.plan.poses)} waypoints generated')
            else:
                self.get_logger().info('Path planning returned empty path')
        except Exception as e:
            self.get_logger().error(f'Path planning service call failed: {e}')

def main(args=None):
    rclpy.init(args=args)
    
    # Create both server and client in the same process using MultiThreadedExecutor
    server_node = NavigationServicesServer()
    client_node = NavigationServicesClient()
    
    # Use MultiThreadedExecutor to handle concurrent service calls
    executor = MultiThreadedExecutor(num_threads=4)
    executor.add_node(server_node)
    executor.add_node(client_node)
    
    try:
        executor.spin()
    except KeyboardInterrupt:
        server_node.get_logger().info('Server shutting down')
        client_node.get_logger().info('Client shutting down')
    finally:
        server_node.destroy_node()
        client_node.destroy_node()
        rclpy.shutdown()

if __name__ == '__main__':
    main()
```

### Actions: Long-running Tasks (800 words)

Actions in ROS 2 provide a communication pattern for long-running operations that may take seconds, minutes, or longer to complete. Unlike services, which provide immediate responses, actions support continuous feedback during execution and allow for goal preemption and cancellation.

**Action Structure**:
Actions define three message types for a complete interaction:
- **Goal**: Request message specifying what the action should do
- **Feedback**: Continuous updates on the action's progress
- **Result**: Final outcome of the action when completed

**When to Use Actions**:
- Navigation to distant locations that takes time
- Complex manipulation tasks with multiple steps
- Data processing that requires significant computation
- Calibration procedures
- Any task that benefits from progress monitoring

**Action Server Implementation**:
An action server manages multiple goals concurrently, handles preemption, and provides feedback during execution. The server implements callbacks for handling goals, cancellations, and execution.

**Action Client Implementation**:
An action client sends goals to servers and can monitor progress through feedback, cancel goals, or send new goals to preempt existing ones.

**Action Goals vs Services**:
While services are appropriate for quick operations that complete immediately, actions are designed for operations that:
- Take a significant amount of time to complete
- Benefit from progress feedback
- May need to be interrupted or canceled
- Require continuous monitoring

### Action Structure (Goal, Feedback, Result) (400 words)

The action interface consists of three distinct message types that define the complete interaction:

**Goal Message**: Specifies the parameters for the action and any constraints. This is sent by the client to initiate the action. For example, a navigation action might include goal position, orientation, and planning constraints.

**Feedback Message**: Provides continuous updates on the action's progress while it executes. The server sends feedback messages at regular intervals to keep the client informed. A navigation action might provide current position, distance to goal, and estimated time remaining.

**Result Message**: Contains the final outcome of the action when it completes successfully or fails. This includes the primary result data and any additional information about the execution. A navigation action result might include the actual path taken, execution statistics, and success/failure indicators.

Each action type requires all three message components for a complete implementation. The action client-server interaction follows a well-defined sequence:
1. Client sends goal to server
2. Server sends initial acknowledgment
3. Server provides feedback during execution
4. Server sends result when complete
5. Client can cancel goal at any time
6. Server can accept/preempt goals based on implementation

### Action Client and Server (400 words)

**Action Server Responsibilities**:
- Accept or reject incoming goals based on current state
- Execute goals and provide feedback during execution
- Handle cancellation requests appropriately
- Send final results when actions complete
- Manage multiple concurrent goals
- Implement timeout and error handling

**Action Client Capabilities**:
- Send goals to action servers
- Receive feedback during execution
- Cancel or preempt active goals
- Handle goal completion or failure
- Monitor action status and progress

The action server implementation typically includes:
- Goal callback: Determines if a new goal can be accepted
- Cancel callback: Handles goal cancellation requests
- Execute callback: Implements the actual action logic with feedback

Action clients can monitor multiple goals simultaneously and coordinate between different actions for complex behaviors. The action interface provides built-in support for goal preemption, allowing new goals to interrupt ongoing operations when appropriate.

### Cancellation and Preemption (400 words)

Cancellation and preemption are key features that distinguish actions from services, allowing for responsive behavior in dynamic environments.

**Cancellation** allows clients to request that an active goal be stopped. When a cancellation request is received, the action server should cleanly stop the current operation, perform any necessary cleanup, and return a result indicating that the goal was cancelled.

**Preemption** occurs when a new goal is sent to a server that is already executing a goal. The server can choose to accept the new goal and preemption the current one, or reject the new goal. This is particularly useful for navigation systems where new destinations can override previous ones.

The action server must implement proper state management to handle these scenarios gracefully. During cancellation, resources should be properly released, and the system should return to a known safe state.

In robotics applications, preemption enables responsive behavior for systems that need to react to changing priorities or new information. For example, a robot performing a long navigation task can be redirected if a more urgent task arrives.

Both cancellation and preemption require careful consideration of safety and system state. Actions that manipulate objects or move robots must ensure safe termination without leaving the system in an unsafe configuration.

### Code Example: Navigation Action (1000 words)

```python
import rclpy
from rclpy.action import ActionServer, ActionClient
from rclpy.node import Node
from rclpy.callback_groups import ReentrantCallbackGroup
from rclpy.executors import MultiThreadedExecutor
from nav2_msgs.action import NavigateToPose
from geometry_msgs.msg import PoseStamped, Point, Quaternion
from std_msgs.msg import String
import time
import math
from threading import Lock

# Since nav2_msgs.action.NavigateToPose might not be available in all installations,
# we'll create a simplified navigation action interface

class NavigateToPoseGoal:
    def __init__(self):
        self.pose = PoseStamped()

class NavigateToPoseResult:
    def __init__(self):
        self.result = True
        self.message = "Navigation completed successfully"

class NavigateToPoseFeedback:
    def __init__(self):
        self.current_pose = PoseStamped()
        self.distance_remaining = 0.0
        self.time_remaining = 0.0

class SimpleNavigateToPoseAction:
    """Simplified action interface for navigation"""
    def __init__(self):
        pass

class NavigationActionServer(Node):
    """
    Action server that simulates robot navigation to a target pose
    """
    
    def __init__(self):
        super().__init__('navigation_action_server')
        
        # Create action server with reentrant callback group
        self.action_server = ActionServer(
            self,
            NavigateToPose,  # Would use SimpleNavigateToPoseAction in real implementation
            'navigate_to_pose',
            execute_callback=self.execute_callback,
            callback_group=ReentrantCallbackGroup())
        
        # Publishers for navigation
        self.cmd_vel_pub = self.create_publisher(String, 'cmd_vel', 10)
        self.current_pose_pub = self.create_publisher(PoseStamped, 'current_pose', 10)
        
        # Robot state
        self.current_pose = PoseStamped()
        self.current_pose.pose.position.x = 0.0
        self.current_pose.pose.position.y = 0.0
        self.current_pose.pose.position.z = 0.0
        self.current_pose.pose.orientation.w = 1.0
        
        # Navigation state
        self.navigation_active = False
        self.destination = None
        self.navigation_lock = Lock()
        
        self.get_logger().info('Navigation Action Server initialized')
    
    def execute_callback(self, goal_handle):
        """
        Execute the navigation action
        This method is called when a new goal is received
        """
        self.get_logger().info('Received navigation goal')
        
        # In a real implementation, this would use the goal_handle
        # For this example, we'll simulate the behavior
        goal = goal_handle.request
        
        # Extract goal position
        target_x = goal.pose.pose.position.x
        target_y = goal.pose.pose.position.y
        
        self.get_logger().info(
            f'Navigating to ({target_x:.2f}, {target_y:.2f})')
        
        # Simulate navigation process with feedback
        start_time = time.time()
        total_distance = math.sqrt(
            (target_x - self.current_pose.pose.position.x)**2 +
            (target_y - self.current_pose.pose.position.y)**2)
        
        # Navigation loop
        steps = 100  # Simulate 100 steps to reach goal
        for i in range(steps):
            # Check if goal was canceled
            if goal_handle.is_cancel_requested:
                self.get_logger().info('Navigation goal canceled')
                goal_handle.canceled()
                
                # Create result
                result = NavigateToPose.Result()
                result.result = False
                result.message = "Navigation canceled"
                
                return result
            
            # Calculate current position in journey
            progress = i / (steps - 1)
            current_x = self.current_pose.pose.position.x + (target_x - self.current_pose.pose.position.x) * progress
            current_y = self.current_pose.pose.position.y + (target_y - self.current_pose.pose.position.y) * progress
            
            # Update current pose
            self.current_pose.pose.position.x = current_x
            self.current_pose.pose.position.y = current_y
            
            # Calculate distance remaining
            distance_remaining = math.sqrt(
                (target_x - current_x)**2 + (target_y - current_y)**2)
            
            # Calculate estimated time remaining (simulated)
            elapsed_time = time.time() - start_time
            estimated_total_time = elapsed_time / progress if progress > 0 else 10.0
            time_remaining = estimated_total_time - elapsed_time
            
            # Create and publish feedback
            feedback_msg = NavigateToPose.Feedback()
            feedback_msg.current_pose = self.current_pose
            feedback_msg.distance_remaining = distance_remaining
            feedback_msg.time_remaining = time_remaining
            
            goal_handle.publish_feedback(feedback_msg)
            
            # Publish current pose to topic as well
            self.current_pose_pub.publish(self.current_pose)
            
            # Simulate navigation delay
            time.sleep(0.1)
            
            self.get_logger().debug(
                f'Navigation progress: {progress*100:.1f}%, '
                f'Distance: {distance_remaining:.2f}m')
        
        # Navigation complete
        self.get_logger().info('Navigation completed successfully')
        
        # Set final position
        self.current_pose.pose.position.x = target_x
        self.current_pose.pose.position.y = target_y
        self.current_pose_pub.publish(self.current_pose)
        
        # Create result
        result = NavigateToPose.Result()
        result.result = True
        result.message = f"Successfully navigated to ({target_x:.2f}, {target_y:.2f})"
        
        goal_handle.succeed()
        
        return result

class NavigationActionClient(Node):
    """
    Action client that sends navigation goals to the server
    """
    
    def __init__(self):
        super().__init__('navigation_action_client')
        
        # Create action client
        self._action_client = ActionClient(
            self,
            NavigateToPose,  # Would use SimpleNavigateToPoseAction in real implementation
            'navigate_to_pose')
        
        # Wait for action server to be available
        self.get_logger().info('Waiting for navigation action server...')
        self._action_client.wait_for_server()
        
        # Timer to send navigation goals
        self.nav_timer = self.create_timer(5.0, self.send_goal)
        self.goal_count = 0
        
        self.get_logger().info('Navigation Action Client initialized')
    
    def send_goal(self):
        """Send a navigation goal to the action server"""
        self.get_logger().info(f'Sending navigation goal #{self.goal_count + 1}')
        
        # Create goal message
        goal_msg = NavigateToPose.Goal()
        
        # Define destination coordinates (creating a pattern)
        destinations = [
            (2.0, 1.0),    # Goal 1
            (3.0, 4.0),    # Goal 2
            (1.0, 3.0),    # Goal 3
            (0.0, 0.0),    # Return to start
        ]
        
        # Cycle through destinations
        target_x, target_y = destinations[self.goal_count % len(destinations)]
        
        goal_msg.pose.pose.position.x = target_x
        goal_msg.pose.position.y = target_y
        goal_msg.pose.pose.position.z = 0.0
        goal_msg.pose.pose.orientation.w = 1.0  # Default orientation
        
        # Send goal and set callbacks
        self._send_goal_future = self._action_client.send_goal_async(
            goal_msg,
            feedback_callback=self.feedback_callback)
        
        self._send_goal_future.add_done_callback(self.goal_response_callback)
        
        self.goal_count += 1
    
    def goal_response_callback(self, future):
        """Handle response from action server about goal acceptance"""
        goal_handle = future.result()
        if not goal_handle.accepted:
            self.get_logger().info('Goal rejected by server')
            return
        
        self.get_logger().info('Goal accepted by server')
        
        # Get result
        self._get_result_future = goal_handle.get_result_async()
        self._get_result_future.add_done_callback(self.get_result_callback)
    
    def feedback_callback(self, feedback_msg):
        """Handle feedback during navigation execution"""
        current_pos = feedback_msg.feedback.current_pose.pose.position
        distance_remaining = feedback_msg.feedback.distance_remaining
        time_remaining = feedback_msg.feedback.time_remaining
        
        self.get_logger().info(
            f'  Current: ({current_pos.x:.2f}, {current_pos.y:.2f}), '
            f'Remaining: {distance_remaining:.2f}m, '
            f'Time: {time_remaining:.1f}s')
    
    def get_result_callback(self, future):
        """Handle final result from action server"""
        result = future.result().result
        self.get_logger().info(f'Navigation result: {result.message}')

def main(args=None):
    rclpy.init(args=args)
    
    # Create action server and client
    server_node = NavigationActionServer()
    client_node = NavigationActionClient()
    
    # Use MultiThreadedExecutor to handle both nodes concurrently
    executor = MultiThreadedExecutor(num_threads=4)
    executor.add_node(server_node)
    executor.add_node(client_node)
    
    try:
        executor.spin()
    except KeyboardInterrupt:
        server_node.get_logger().info('Action server shutting down')
        client_node.get_logger().info('Action client shutting down')
    finally:
        server_node.destroy_node()
        client_node.destroy_node()
        rclpy.shutdown()

if __name__ == '__main__':
    main()
```

## Week 4: Building ROS 2 Packages (5,000 words)

### Package Structure and Organization (1,200 words)

ROS 2 packages form the fundamental organizational unit for code, providing a standardized way to group related functionality, dependencies, and resources. Understanding proper package structure is essential for creating maintainable, reusable, and distributable ROS 2 code.

**Package Directory Structure**:
A typical ROS 2 package follows a consistent directory structure:

```
my_robot_package/
├── CMakeLists.txt          # Build configuration for C++ packages
├── package.xml             # Package metadata and dependencies
├── src/                    # Source code files
│   ├── nodes/              # Node implementation files
│   └── lib/                # Library files
├── include/                # Header files for C++ packages
├── launch/                 # Launch files for starting multiple nodes
├── config/                 # Configuration files
├── params/                 # Parameter files
├── msg/                    # Custom message definitions
├── srv/                    # Custom service definitions
├── action/                 # Custom action definitions
├── test/                   # Test files
├── scripts/                # Python scripts
└── README.md               # Package documentation
```

**Package Naming Conventions**:
ROS 2 packages should follow specific naming conventions:
- Use lowercase letters only
- Separate words with underscores (snake_case)
- Use descriptive names that clearly indicate package functionality
- Avoid generic names that might conflict with other packages
- Follow the pattern: `robot_name_function` or `function_description`

**Package Types**:
ROS 2 supports different package types based on build system:
- **ament_cmake**: For C++ packages using CMake build system
- **ament_python**: For Python packages using Python build system
- **cmake**: For C++ packages without ament extensions
- **ament_cmake_python**: For packages containing both C++ and Python

**Resource Indexing**:
ROS 2 uses resource indexing to organize packages and resources. The `resource_index` attribute in `package.xml` indicates where the package's resources should be indexed. Common resource types include:
- `ros_package`: Standard package indexing
- `ros_content`: Package-specific content
- `ros_interface`: Interface definitions (messages, services, actions)

**Package Relationships**:
Packages can have various relationships with other packages:
- **Dependencies**: Packages required for this package to function
- **Test Dependencies**: Packages only needed for testing
- **Build Dependencies**: Packages needed during build process
- **Execution Dependencies**: Packages needed at runtime

**Directory Best Practices**:
- Keep related functionality together in appropriate subdirectories
- Separate headers and implementation files for C++ packages
- Use descriptive directory names that match functionality
- Organize launch files by use case or subsystem
- Keep configuration files in dedicated config directory
- Maintain source files organized by node or component

**Version Control Integration**:
Packages should include proper version control configuration:
- `.gitignore` to exclude build artifacts and temporary files
- `README.md` with package documentation and usage instructions
- `CHANGELOG.rst` to track package changes over time
- Proper licensing information

**Package Metadata**:
The `package.xml` file contains crucial metadata:
- Package name, version, and description
- Author and maintainer information
- License details
- Dependencies and build type
- Exported libraries and interfaces

### CMakeLists.txt and package.xml Explained (1,500 words)

**CMakeLists.txt Configuration**:
The CMakeLists.txt file is the cornerstone of C++ package builds in ROS 2, defining how source code is compiled, linked, and installed. Understanding its structure is critical for creating properly functioning packages.

The file typically begins with:
```cmake
cmake_minimum_required(VERSION 3.5)
project(my_package_name)
```

**Finding Dependencies**:
```cmake
# Find required packages
find_package(ament_cmake REQUIRED)
find_package(rclcpp REQUIRED)
find_package(std_msgs REQUIRED)
find_package(geometry_msgs REQUIRED)
find_package(sensor_msgs REQUIRED)
```

**Node Compilation**:
Each executable node is defined with:
```cmake
add_executable(my_node src/my_node.cpp)
ament_target_dependencies(my_node 
  rclcpp 
  std_msgs 
  geometry_msgs
)
```

**Library Creation**:
For reusable code across multiple nodes:
```cmake
add_library(my_library 
  src/my_library.cpp
)
ament_target_dependencies(my_library 
  rclcpp
  std_msgs
)
```

**Install Targets**:
Proper installation configuration:
```cmake
install(TARGETS
  my_node
  DESTINATION lib/${PROJECT_NAME}
)

install(DIRECTORY
  launch/
  config/
  DESTINATION share/${PROJECT_NAME}/
)
```

**Complete CMakeLists.txt Example**:
```cmake
cmake_minimum_required(VERSION 3.8)
project(robot_control_package)

if(CMAKE_COMPILER_IS_GNUCXX OR CMAKE_CXX_COMPILER_ID MATCHES "Clang")
  add_compile_options(-Wall -Wextra -Wpedantic)
endif()

# Find dependencies
find_package(ament_cmake REQUIRED)
find_package(rclcpp REQUIRED)
find_package(std_msgs REQUIRED)
find_package(geometry_msgs REQUIRED)
find_package(sensor_msgs REQUIRED)
find_package(tf2 REQUIRED)
find_package(tf2_ros REQUIRED)
find_package(nav_msgs REQUIRED)

# Include directories
include_directories(
  include
)

# Define executables
add_executable(pose_publisher src/pose_publisher.cpp)
add_executable(velocity_controller src/velocity_controller.cpp)
add_executable(sensor_processor src/sensor_processor.cpp)

# Define library
add_library(robot_control_lib 
  src/robot_controller.cpp
  src/path_planner.cpp
  src/navigation_utils.cpp
)

# Set dependencies
ament_target_dependencies(pose_publisher
  rclcpp
  geometry_msgs
  nav_msgs
)

ament_target_dependencies(velocity_controller
  rclcpp
  geometry_msgs
  std_msgs
)

ament_target_dependencies(sensor_processor
  rclcpp
  sensor_msgs
  std_msgs
)

ament_target_dependencies(robot_control_lib
  rclcpp
  geometry_msgs
  tf2
  tf2_ros
)

# Install targets
install(TARGETS
  pose_publisher
  velocity_controller
  sensor_processor
  robot_control_lib
  LIBRARY DESTINATION lib
  RUNTIME DESTINATION lib/${PROJECT_NAME}
)

# Install headers
install(DIRECTORY include/
  DESTINATION include/
)

# Install launch files
install(DIRECTORY launch/
  DESTINATION share/${PROJECT_NAME}/launch
)

# Install config files
install(DIRECTORY config/
  DESTINATION share/${PROJECT_NAME}/config
)

# Install scripts
install(PROGRAMS
  scripts/setup_robot.sh
  scripts/calibrate_sensors.py
  DESTINATION lib/${PROJECT_NAME}
)

# Package configuration
if(BUILD_TESTING)
  find_package(ament_lint_auto REQUIRED)
  ament_lint_auto_find_test_dependencies()
endif()

ament_package()
```

**package.xml Configuration**:
The package.xml file provides metadata and dependency information in XML format:

```xml
<?xml version="1.0"?>
<?xml-model href="http://download.ros.org/schema/package_format3.xsd" schematypens="http://www.w3.org/2001/XMLSchema"?>
<package format="3">
  <name>robot_control_package</name>
  <version>1.0.0</version>
  <description>A package for robot control and navigation</description>
  
  <maintainer email="maintainer@example.com">Maintainer Name</maintainer>
  <license>Apache License 2.0</license>
  
  <author email="author@example.com">Author Name</author>
  
  <buildtool_depend>ament_cmake</buildtool_depend>
  
  <depend>rclcpp</depend>
  <depend>std_msgs</depend>
  <depend>geometry_msgs</depend>
  <depend>sensor_msgs</depend>
  <depend>nav_msgs</depend>
  <depend>tf2</depend>
  <depend>tf2_ros</depend>
  <depend>message_filters</depend>
  
  <exec_depend>robot_state_publisher</exec_depend>
  <exec_depend>joint_state_publisher</exec_depend>
  
  <test_depend>ament_lint_auto</test_depend>
  <test_depend>ament_lint_common</test_depend>
  
  <export>
    <build_type>ament_cmake</build_type>
  </export>
</package>
```

**Build Types**:
Different build types require different export declarations:
- `ament_cmake`: For CMake-based builds
- `ament_python`: For Python packages
- `cmake`: For CMake without ament extensions

**Dependency Categories**:
- **build_depend**: Needed during compilation
- **build_export_depend**: Needed by packages that depend on this
- **buildtool_depend**: Tools required for building
- **exec_depend**: Needed at runtime
- **test_depend**: Needed for testing

### Python vs C++ Nodes: When to Use Which (800 words)

**When to Use Python Nodes**:
Python provides rapid prototyping capabilities with concise syntax and rich ecosystem of libraries. Python nodes are ideal for:
- Prototyping and proof-of-concept development
- Data analysis and visualization
- Configuration and scripting nodes
- Interfaces to external services and APIs
- Educational and learning contexts
- High-level executive nodes that coordinate other components

Python's garbage collection and dynamic typing make it ideal for quick development cycles, though it may not meet real-time requirements for critical control loops.

**Advantages of Python**:
- Rapid development and testing
- Extensive library ecosystem (NumPy, SciPy, OpenCV, etc.)
- Easy debugging and interactive development
- Integration with data science and machine learning tools
- Lower barrier to entry for new developers

**When to Use C++ Nodes**:
C++ provides performance, real-time capabilities, and fine-grained control over system resources. C++ nodes are preferred for:
- Real-time control systems requiring deterministic timing
- Performance-critical applications with high-frequency loops
- System-level drivers and hardware interfaces
- Applications with strict memory constraints
- Safety-critical systems requiring predictable behavior
- Integration with existing C++ codebases

**Advantages of C++**:
- High performance and efficiency
- Real-time system support
- Predictable memory usage
- Direct hardware access
- Better for resource-constrained environments
- Integration with legacy code

**Performance Comparison**:
C++ typically offers 10-100x performance improvement over Python for computationally intensive tasks, though Python can be sufficient for many robotics applications that are I/O bound rather than CPU bound.

**Development Speed Trade-offs**:
Python development is typically 2-5x faster than C++ for feature implementation, but C++ may save time in the long run due to performance and stability characteristics.

### Launch Files: Orchestrating Multiple Nodes (1,500 words)

Launch files provide a powerful mechanism to start multiple ROS 2 nodes with specific configurations simultaneously. They eliminate the need to manually launch each node separately and enable complex system-level operations.

**XML Launch Files**:
XML-based launch files were the original ROS 2 launch format, offering declarative node specification:

```xml
<launch>
  <!-- Define parameters -->
  <arg name="robot_name" default="turtlebot4" />
  <arg name="use_sim_time" default="false" />
  
  <!-- Launch robot state publisher -->
  <node pkg="robot_state_publisher" 
        exec="robot_state_publisher" 
        name="robot_state_publisher">
    <param name="use_sim_time" value="$(var use_sim_time)" />
    <param name="robot_description" 
           value="$(file $(find-pkg-share my_robot_description)/urdf/robot.urdf)" />
  </node>
  
  <!-- Launch joint state publisher -->
  <node pkg="joint_state_publisher" 
        exec="joint_state_publisher" 
        name="joint_state_publisher">
    <param name="use_sim_time" value="$(var use_sim_time)" />
  </node>
  
  <!-- Launch navigation stack -->
  <group>
    <node pkg="nav2_bringup" exec="planner_server" name="planner_server" />
    <node pkg="nav2_bringup" exec="controller_server" name="controller_server" />
    <node pkg="nav2_bringup" exec="behavior_server" name="behavior_server" />
  </group>
</launch>
```

**Python Launch Files**:
Python-based launch files provide more flexibility and programmatic control:

```python
from launch import LaunchDescription
from launch.actions import DeclareLaunchArgument, IncludeLaunchDescription
from launch.substitutions import LaunchConfiguration, PathJoinSubstitution
from launch_ros.actions import Node
from launch_ros.substitutions import FindPackageShare

def generate_launch_description():
    # Declare launch arguments
    use_sim_time = DeclareLaunchArgument(
        'use_sim_time',
        default_value='false',
        description='Use simulation time'
    )
    
    # Define launch configuration
    use_sim_time_config = LaunchConfiguration('use_sim_time')
    
    # Create nodes
    robot_state_publisher = Node(
        package='robot_state_publisher',
        executable='robot_state_publisher',
        name='robot_state_publisher',
        parameters=[
            {'use_sim_time': use_sim_time_config},
            {'robot_description':
                PathJoinSubstitution([
                    FindPackageShare('my_robot_description'),
                    'urdf',
                    'robot.urdf'
                ])
            }
        ]
    )
    
    joint_state_publisher = Node(
        package='joint_state_publisher',
        executable='joint_state_publisher',
        name='joint_state_publisher',
        parameters=[{'use_sim_time': use_sim_time_config}]
    )
    
    return LaunchDescription([
        use_sim_time,
        robot_state_publisher,
        joint_state_publisher,
    ])
```

**YAML Launch Files**:
YAML launch files offer a more concise format for simple configurations:

```yaml
launch:
  - node:
      pkg: "rclpy"
      exec: "listener"
      name: "listener"
      namespace: "demo"
      parameters:
        - {use_sim_time: false}
      remappings:
        - ["chatter", "my_chatter"]
  
  - node:
      pkg: "rclpy"
      exec: "talker"
      name: "talker"
      namespace: "demo"
      parameters:
        - {use_sim_time: false}
```

**Advanced Launch Features**:
Launch files support sophisticated configuration options:

**Conditional Launch**:
```python
from launch.conditions import IfCondition, UnlessCondition

# Launch node only if condition is met
node_with_condition = Node(
    package='my_package',
    executable='my_executable',
    condition=IfCondition(LaunchConfiguration('enable_feature'))
)
```

**Environment Variables**:
```python
from launch.actions import SetEnvironmentVariable

# Set environment variables for launched nodes
set_env_var = SetEnvironmentVariable(
    name='MY_ROBOT_CONFIG',
    value='/path/to/config'
)
```

**Parameter Loading**:
```python
# Load parameters from YAML file
params_file = PathJoinSubstitution([
    FindPackageShare('my_robot_config'),
    'config',
    'robot_params.yaml'
])

node_with_params = Node(
    package='my_package',
    executable='my_node',
    parameters=[params_file]
)
```

**Launch File Best Practices**:
- Use launch arguments for configurable parameters
- Organize complex systems with launch file composition
- Include proper error handling and validation
- Document launch file purpose and arguments
- Use consistent naming conventions
- Separate different system configurations into different launch files

## Week 5: Advanced ROS 2 (6,000 words)

### TF2 (Transform library) (2,000 words)

### Coordinate Frames in Robotics (500 words)

### Static vs Dynamic Transforms (500 words)

### Transform Trees (500 words)

### Code Example: Publishing and Listening to Transforms (500 words)

### Parameter Management (1,500 words)

### ROS 2 Bags: Recording and Playback (1,200 words)

### Debugging Tools: rqt, rviz2 (1,300 words)

This comprehensive coverage of ROS 2 fundamentals provides the foundation for developing sophisticated robotics applications using the Robot Operating System 2.