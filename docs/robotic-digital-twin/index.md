---
title: "Module 2: The Digital Twin (Gazebo & Unity)"
sidebar_position: 3
---

# Module 2: The Digital Twin (Gazebo & Unity)

## Introduction to Digital Twins in Robotics

Digital twins represent a revolutionary approach to robotics development, where physical systems are mirrored in virtual environments with high fidelity. In the context of humanoid robotics, digital twins serve as essential tools for testing, validation, and development without the risks and costs associated with physical hardware.

A digital twin in robotics is a virtual replica of a physical robot that simulates its behavior, interactions, and responses to various stimuli. This virtual environment allows developers to:

- Test algorithms safely before deployment on physical hardware
- Validate control strategies without wear and tear on expensive components
- Simulate complex scenarios that would be dangerous or impossible to recreate physically
- Accelerate development cycles through rapid prototyping
- Train AI models with synthetic data that closely matches real-world conditions

In humanoid robotics, digital twins are particularly valuable because these systems have complex kinematics, multiple degrees of freedom, and must interact with environments in ways that mimic human movement and behavior.

## Core Concepts: Gazebo and Unity Integration

### Gazebo Physics Simulation

Gazebo is a powerful, open-source physics simulator that provides realistic dynamics, sensors, and environments for robotics applications. It features:

- **Physics Engine**: Advanced collision detection and dynamics simulation using ODE, Bullet, or DART
- **Sensor Simulation**: Accurate modeling of LiDAR, cameras, IMUs, and other robot sensors
- **Environment Creation**: Tools for building complex world models with realistic lighting and physics
- **ROS 2 Integration**: Native support for ROS 2 communication protocols

### Unity Rendering and Visualization

Unity serves as the visual layer in our digital twin architecture, providing high-quality rendering and visualization capabilities:

- **High-Fidelity Graphics**: Realistic lighting, materials, and visual effects
- **Real-time Rendering**: Smooth visualization of robot movements and interactions
- **VR/AR Support**: Capability to create immersive environments for teleoperation
- **User Interface Tools**: Intuitive controls for robot monitoring and interaction

### Physics Simulation Fundamentals

#### Gravity and Environmental Forces

In Gazebo, gravity is simulated using Newtonian physics with the default Earth gravity of 9.8 m/s². The simulation accounts for:

```xml
<!-- In your world file -->
<world name="default">
  <gravity>0 0 -9.8</gravity>
  <!-- Additional world properties -->
</world>
```

Gravity affects all objects in the simulation with realistic acceleration, allowing for proper testing of balance algorithms crucial for humanoid robots.

#### Collision Detection and Response

Gazebo's collision system uses geometric approximations of robot links to detect and respond to collisions:

- **Static Collisions**: Fixed objects in the environment
- **Dynamic Collisions**: Moving objects that respond to physics
- **Sensor Collisions**: Special collision meshes for touch sensors

The collision response is governed by parameters like friction coefficients, restitution (bounciness), and surface properties.

#### Humanoid-Specific Considerations

Humanoid robots require special attention to:

- **Center of Mass**: Accurate modeling to ensure stable walking
- **Contact Points**: Feet and hand interactions with surfaces
- **Balance Control**: Simulation of complex balance algorithms
- **Joint Limits**: Realistic range of motion constraints

## Sensor Simulation in Digital Twins

### LiDAR Simulation

LiDAR (Light Detection and Ranging) sensors are crucial for navigation and environment mapping. In Gazebo:

```xml
<!-- Example LiDAR sensor in URDF -->
<gazebo reference="lidar_link">
  <sensor type="ray" name="lidar_sensor">
    <pose>0 0 0 0 0 0</pose>
    <visualize>true</visualize>
    <update_rate>10</update_rate>
    <ray>
      <scan>
        <horizontal>
          <samples>360</samples>
          <resolution>1</resolution>
          <min_angle>-3.14159</min_angle>
          <max_angle>3.14159</max_angle>
        </horizontal>
      </scan>
      <range>
        <min>0.1</min>
        <max>30.0</max>
        <resolution>0.01</resolution>
      </range>
    </ray>
    <plugin name="lidar_controller" filename="libgazebo_ros_ray_sensor.so">
      <topic_name>scan</topic_name>
      <frame_name>lidar_link</frame_name>
    </plugin>
  </sensor>
</gazebo>
```

### Depth Camera Simulation

Depth cameras provide 3D information about the environment:

```xml
<!-- Depth camera in URDF -->
<gazebo reference="camera_link">
  <sensor type="depth" name="camera_depth">
    <always_on>true</always_on>
    <visualize>true</visualize>
    <update_rate>30.0</update_rate>
    <camera name="head">
      <horizontal_fov>1.047</horizontal_fov>
      <image>
        <width>640</width>
        <height>480</height>
        <format>R8G8B8</format>
      </image>
      <clip>
        <near>0.1</near>
        <far>100</far>
      </clip>
    </camera>
    <plugin name="camera_controller" filename="libgazebo_ros_openni_kinect.so">
      <baseline>0.2</baseline>
      <distortion_k1>0.0</distortion_k1>
      <distortion_k2>0.0</distortion_k2>
      <distortion_k3>0.0</distortion_k3>
      <distortion_t1>0.0</distortion_t1>
      <distortion_t2>0.0</distortion_t2>
      <point_cloud_cutoff>0.4</point_cloud_cutoff>
      <point_cloud_cutoff_max>3.5</point_cloud_cutoff_max>
      <Cx_prime>0</Cx_prime>
      <Cx>0</Cx>
      <Cy>0</Cy>
      <focal_length>0</focal_length>
      <hack_baseline>0</hack_baseline>
      <frame_name>camera_depth_frame</frame_name>
    </plugin>
  </sensor>
</gazebo>
```

### IMU Simulation

Inertial Measurement Units (IMUs) provide orientation and acceleration data:

```xml
<!-- IMU sensor in URDF -->
<gazebo reference="imu_link">
  <sensor name="imu_sensor" type="imu">
    <always_on>true</always_on>
    <update_rate>100</update_rate>
    <visualize>false</visualize>
    <imu>
      <angular_velocity>
        <x>
          <noise type="gaussian">
            <mean>0.0</mean>
            <stddev>2e-4</stddev>
          </noise>
        </x>
        <y>
          <noise type="gaussian">
            <mean>0.0</mean>
            <stddev>2e-4</stddev>
          </noise>
        </y>
        <z>
          <noise type="gaussian">
            <mean>0.0</mean>
            <stddev>2e-4</stddev>
          </noise>
        </z>
      </angular_velocity>
      <linear_acceleration>
        <x>
          <noise type="gaussian">
            <mean>0.0</mean>
            <stddev>1.7e-2</stddev>
          </noise>
        </x>
        <y>
          <noise type="gaussian">
            <mean>0.0</mean>
            <stddev>1.7e-2</stddev>
          </noise>
        </y>
        <z>
          <noise type="gaussian">
            <mean>0.0</mean>
            <stddev>1.7e-2</stddev>
          </noise>
        </z>
      </linear_acceleration>
    </imu>
    <plugin name="imu_plugin" filename="libgazebo_ros_imu.so">
      <bodyName>imu_link</bodyName>
      <topicName>imu/data</topicName>
      <serviceName>imu/service</serviceName>
      <gaussianNoise>0.0</gaussianNoise>
      <updateRate>100.0</updateRate>
    </plugin>
  </sensor>
</gazebo>
```

### ROS 2 Integration

Sensor data flows through ROS 2 topics:

```python
# Example Python code to subscribe to sensor data
import rclpy
from rclpy.node import Node
from sensor_msgs.msg import LaserScan, Image, Imu
from cv_bridge import CvBridge
import numpy as np

class SensorDataCollector(Node):
    def __init__(self):
        super().__init__('sensor_collector')
        
        # Subscribers for different sensor types
        self.lidar_subscription = self.create_subscription(
            LaserScan,
            '/scan',
            self.lidar_callback,
            10
        )
        
        self.camera_subscription = self.create_subscription(
            Image,
            '/camera/image_raw',
            self.camera_callback,
            10
        )
        
        self.imu_subscription = self.create_subscription(
            Imu,
            '/imu/data',
            self.imu_callback,
            10
        )
        
        self.bridge = CvBridge()
    
    def lidar_callback(self, msg):
        # Process LiDAR data
        ranges = np.array(msg.ranges)
        angle_min = msg.angle_min
        angle_max = msg.angle_max
        
        self.get_logger().info(f'LIDAR data: {len(ranges)} points')
    
    def camera_callback(self, msg):
        # Convert ROS Image to OpenCV format
        cv_image = self.bridge.imgmsg_to_cv2(msg, 'bgr8')
        
        # Process image data
        height, width, _ = cv_image.shape
        self.get_logger().info(f'Camera data: {width}x{height}')
    
    def imu_callback(self, msg):
        # Extract IMU data
        orientation = msg.orientation
        angular_velocity = msg.angular_velocity
        linear_acceleration = msg.linear_acceleration
        
        self.get_logger().info(f'IMU orientation: ({orientation.x}, {orientation.y}, {orientation.z}, {orientation.w})')

def main(args=None):
    rclpy.init(args=args)
    sensor_collector = SensorDataCollector()
    rclpy.spin(sensor_collector)
    sensor_collector.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

## Setting Up Your Digital Twin Environment

### Gazebo Setup Tutorial

#### Step 1: Install Gazebo Harmonic

```bash
# On Ubuntu 22.04 with ROS 2 Humble
sudo apt update
sudo apt install ros-humble-gazebo-ros-pkgs ros-humble-gazebo-ros-control
```

#### Step 2: Create a Gazebo World

Create your first world file at `~/robotics_ws/src/my_robot/worlds/basic_room.world`:

```xml
<?xml version="1.0" ?>
<sdf version="1.7">
  <world name="basic_room">
    <!-- Include the sun -->
    <include>
      <uri>model://sun</uri>
    </include>

    <!-- Include ground plane -->
    <include>
      <uri>model://ground_plane</uri>
    </include>

    <!-- Simple room with walls -->
    <model name="room_walls">
      <!-- Front wall -->
      <link name="front_wall">
        <pose>0 5 1.5 0 0 0</pose>
        <collision name="front_wall_collision">
          <geometry>
            <box>
              <size>10 0.2 3</size>
            </box>
          </geometry>
        </collision>
        <visual name="front_wall_visual">
          <geometry>
            <box>
              <size>10 0.2 3</size>
            </box>
          </geometry>
          <material>
            <ambient>0.8 0.8 0.8 1</ambient>
            <diffuse>0.8 0.8 0.8 1</diffuse>
          </material>
        </visual>
      </link>

      <!-- Back wall -->
      <link name="back_wall">
        <pose>0 -5 1.5 0 0 3.14159</pose>
        <collision name="back_wall_collision">
          <geometry>
            <box>
              <size>10 0.2 3</size>
            </box>
          </geometry>
        </collision>
        <visual name="back_wall_visual">
          <geometry>
            <box>
              <size>10 0.2 3</size>
            </box>
          </geometry>
          <material>
            <ambient>0.8 0.8 0.8 1</ambient>
            <diffuse>0.8 0.8 0.8 1</diffuse>
          </material>
        </visual>
      </link>

      <!-- Left wall -->
      <link name="left_wall">
        <pose>-5 0 1.5 0 0 1.5708</pose>
        <collision name="left_wall_collision">
          <geometry>
            <box>
              <size>10 0.2 3</size>
            </box>
          </geometry>
        </collision>
        <visual name="left_wall_visual">
          <geometry>
            <box>
              <size>10 0.2 3</size>
            </box>
          </geometry>
          <material>
            <ambient>0.8 0.8 0.8 1</ambient>
            <diffuse>0.8 0.8 0.8 1</diffuse>
          </material>
        </visual>
      </link>

      <!-- Right wall -->
      <link name="right_wall">
        <pose>5 0 1.5 0 0 -1.5708</pose>
        <collision name="right_wall_collision">
          <geometry>
            <box>
              <size>10 0.2 3</size>
            </box>
          </geometry>
        </collision>
        <visual name="right_wall_visual">
          <geometry>
            <box>
              <size>10 0.2 3</size>
            </box>
          </geometry>
          <material>
            <ambient>0.8 0.8 0.8 1</ambient>
            <diffuse>0.8 0.8 0.8 1</diffuse>
          </material>
        </visual>
      </link>
    </model>

    <!-- Add objects to test collision -->
    <model name="obstacle_box">
      <static>true</static>
      <link name="box_link">
        <pose>2 2 0.5 0 0 0</pose>
        <collision name="box_collision">
          <geometry>
            <box>
              <size>1 1 1</size>
            </box>
          </geometry>
        </collision>
        <visual name="box_visual">
          <geometry>
            <box>
              <size>1 1 1</size>
            </box>
          </geometry>
          <material>
            <ambient>0.5 0.2 0.8 1</ambient>
            <diffuse>0.5 0.2 0.8 1</diffuse>
          </material>
        </visual>
      </link>
    </model>
  </world>
</sdf>
```

#### Step 3: Launch Gazebo with Your World

```bash
# Launch Gazebo with your custom world
gz sim -r basic_room.world
```

### Unity Setup Tutorial

#### Step 1: Install Unity Hub and Editor

1. Download Unity Hub from [Unity's website](https://unity.com/download)
2. Install Unity Hub and add the latest LTS version (2022.3.x or later)
3. Create a new 3D project named "RoboticsDigitalTwin"

#### Step 2: Import Robotics Packages

In Unity, add the following packages:

```
Window → Package Manager → "+" → "Add package from git URL"
```

Add these packages:

1. `com.unity.robotics.ros-tcp-connector` - For ROS communication
2. `com.unity.robotics.ros-bridge` - For data exchange with ROS
3. `com.unity.robotics.urdf-importer` - For importing URDF models

#### Step 3: Create Basic Robot Visualization

Create a simple robot model in Unity:

1. Create a new empty GameObject named "Robot"
2. Add child objects for each link (base, torso, head, arms, legs)
3. Set up colliders and visual representations
4. Configure materials for realistic appearance

#### Step 4: Connect Unity to Gazebo

Create a ROS bridge connection script:

```csharp
using UnityEngine;
using Unity.Robotics.ROSTCPConnector;
using Unity.Robotics.ROSTCPConnector.MessageTypes.Sensor;

public class RobotController : MonoBehaviour
{
    ROSConnection ros;
    string robotTopic = "/robot_control";

    // Robot joints
    public Transform baseJoint;
    public Transform shoulderJoint;
    public Transform elbowJoint;

    void Start()
    {
        ros = ROSConnection.instance;
        ros.Subscribe<JointStateMsg>(robotTopic, OnJointStateReceived);
    }

    void OnJointStateReceived(JointStateMsg jointState)
    {
        // Update joint positions based on received ROS messages
        for (int i = 0; i < jointState.name.Count; i++)
        {
            switch (jointState.name[i])
            {
                case "base_joint":
                    baseJoint.localRotation = Quaternion.Euler(0, jointState.position[i] * Mathf.Rad2Deg, 0);
                    break;
                case "shoulder_joint":
                    shoulderJoint.localRotation = Quaternion.Euler(jointState.position[i] * Mathf.Rad2Deg, 0, 0);
                    break;
                case "elbow_joint":
                    elbowJoint.localRotation = Quaternion.Euler(0, 0, jointState.position[i] * Mathf.Rad2Deg);
                    break;
            }
        }
    }

    void Update()
    {
        // Send updated sensor data back to ROS
        SendSensorData();
    }

    void SendSensorData()
    {
        // Publish sensor data back to ROS
        var sensorData = new SensorDataMsg();
        sensorData.position = transform.position;
        sensorData.rotation = transform.rotation;
        
        ros.Send("sensor_data", sensorData);
    }
}
```

## Practical Exercises

### Exercise 1: Basic Robot Simulation in Gazebo

**Objective**: Create a simple wheeled robot and navigate it through a basic environment.

**Steps**:

1. Create a URDF file for a simple differential drive robot:
   ```xml
   <?xml version="1.0"?>
   <robot name="simple_robot" xmlns:xacro="http://www.ros.org/wiki/xacro">
     <material name="blue">
       <color rgba="0 0 0.8 1"/>
     </material>
     
     <link name="base_link">
       <visual>
         <geometry>
           <cylinder length="0.2" radius="0.3"/>
         </geometry>
         <material name="blue"/>
       </visual>
       <collision>
         <geometry>
           <cylinder length="0.2" radius="0.3"/>
         </geometry>
       </collision>
       <inertial>
         <mass value="5.0"/>
         <inertia ixx="0.4" ixy="0.0" ixz="0.0" iyy="0.4" iyz="0.0" izz="0.2"/>
       </inertial>
     </link>
     
     <link name="wheel_left">
       <visual>
         <geometry>
           <cylinder length="0.05" radius="0.1"/>
         </geometry>
       </visual>
       <collision>
         <geometry>
           <cylinder length="0.05" radius="0.1"/>
         </geometry>
       </collision>
       <inertial>
         <mass value="0.5"/>
         <inertia ixx="0.001" ixy="0.0" ixz="0.0" iyy="0.001" iyz="0.0" izz="0.001"/>
       </inertial>
     </link>
     
     <joint name="wheel_left_joint" type="continuous">
       <parent link="base_link"/>
       <child link="wheel_left"/>
       <origin xyz="-0.2 -0.25 0" rpy="1.57079 0 0"/>
       <axis xyz="0 0 1"/>
     </joint>
     
     <link name="wheel_right">
       <visual>
         <geometry>
           <cylinder length="0.05" radius="0.1"/>
         </geometry>
       </visual>
       <collision>
         <geometry>
           <cylinder length="0.05" radius="0.1"/>
         </geometry>
       </collision>
       <inertial>
         <mass value="0.5"/>
         <inertia ixx="0.001" ixy="0.0" ixz="0.0" iyy="0.001" iyz="0.0" izz="0.001"/>
       </inertial>
     </link>
     
     <joint name="wheel_right_joint" type="continuous">
       <parent link="base_link"/>
       <child link="wheel_right"/>
       <origin xyz="-0.2 0.25 0" rpy="1.57079 0 0"/>
       <axis xyz="0 0 1"/>
     </joint>
   </robot>
   ```

2. Create a launch file to spawn the robot in Gazebo:
   ```xml
   <launch>
     <arg name="world" default="empty"/>
     
     <!-- Start Gazebo with world -->
     <include file="$(find gazebo_ros)/launch/empty_world.launch">
       <arg name="world_name" value="$(arg world)"/>
       <arg name="paused" value="false"/>
       <arg name="use_sim_time" value="true"/>
       <arg name="gui" value="true"/>
       <arg name="debug" value="false"/>
     </include>
     
     <!-- Spawn robot -->
     <param name="robot_description" command="$(find xacro)/xacro --inorder '$(find my_robot)/urdf/simple_robot.urdf.xacro'"/>
     <node name="spawn_urdf" pkg="gazebo_ros" type="spawn_model" 
           args="-param robot_description -urdf -model simple_robot -x 0 -y 0 -z 0.5"/>
     
     <!-- Robot state publisher -->
     <node name="robot_state_publisher" pkg="robot_state_publisher" type="robot_state_publisher" 
           respawn="false" output="screen"/>
   </launch>
   ```

3. Launch the simulation and use `teleop_twist_keyboard` to control the robot.

### Exercise 2: Sensor Integration

**Objective**: Integrate a LiDAR sensor into your robot and visualize the data.

**Steps**:

1. Add a LiDAR sensor to your robot's URDF:
   ```xml
   <link name="lidar_link">
     <visual>
       <geometry>
         <cylinder length="0.05" radius="0.05"/>
       </geometry>
     </visual>
     <collision>
       <geometry>
         <cylinder length="0.05" radius="0.05"/>
       </geometry>
     </collision>
   </link>
   
   <joint name="lidar_joint" type="fixed">
     <parent link="base_link"/>
     <child link="lidar_link"/>
     <origin xyz="0.2 0 0.1" rpy="0 0 0"/>
   </joint>
   ```

2. Use RViz to visualize the LiDAR scan data as it detects obstacles in the environment.

3. Write a simple navigation node that uses LiDAR data to avoid obstacles.

## Mini Project: Humanoid Robot Digital Twin

### Objective

Create a complete digital twin of a humanoid robot with realistic physics, sensors, and control systems that can walk, interact with objects, and perceive its environment.

### Components Required

1. **Robot Model**: A humanoid robot with 20+ degrees of freedom
2. **Physics Simulation**: Accurate dynamics and balance control
3. **Sensor System**: IMU, cameras, and joint encoders
4. **Control System**: Walking gait controller
5. **Unity Visualization**: Real-time rendering of robot movement

### Implementation Steps

#### Step 1: Create the Humanoid Robot Model

Create a URDF for a simplified humanoid robot:

```xml
<?xml version="1.0"?>
<robot name="humanoid_robot">
  <!-- Base link -->
  <link name="base_link">
    <visual>
      <geometry>
        <box size="0.3 0.2 0.5"/>
      </geometry>
    </visual>
    <collision>
      <geometry>
        <box size="0.3 0.2 0.5"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="5.0"/>
      <inertia ixx="0.1" ixy="0.0" ixz="0.0" iyy="0.1" iyz="0.0" izz="0.1"/>
    </inertial>
  </link>

  <!-- Torso -->
  <link name="torso">
    <visual>
      <geometry>
        <box size="0.3 0.1 0.6"/>
      </geometry>
    </visual>
    <collision>
      <geometry>
        <box size="0.3 0.1 0.6"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="3.0"/>
      <inertia ixx="0.05" ixy="0.0" ixz="0.0" iyy="0.05" iyz="0.0" izz="0.05"/>
    </inertial>
  </link>

  <!-- Head -->
  <link name="head">
    <visual>
      <geometry>
        <sphere radius="0.1"/>
      </geometry>
    </visual>
    <collision>
      <geometry>
        <sphere radius="0.1"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="1.0"/>
      <inertia ixx="0.002" ixy="0.0" ixz="0.0" iyy="0.002" iyz="0.0" izz="0.002"/>
    </inertial>
  </link>

  <!-- Left Arm -->
  <link name="left_shoulder">
    <visual>
      <geometry>
        <cylinder length="0.2" radius="0.05"/>
      </geometry>
    </visual>
    <collision>
      <geometry>
        <cylinder length="0.2" radius="0.05"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="0.5"/>
      <inertia ixx="0.001" ixy="0.0" ixz="0.0" iyy="0.001" iyz="0.0" izz="0.001"/>
    </inertial>
  </link>

  <!-- Define joints between links -->
  <joint name="torso_joint" type="fixed">
    <parent link="base_link"/>
    <child link="torso"/>
    <origin xyz="0 0 0.4" rpy="0 0 0"/>
  </joint>

  <joint name="head_joint" type="revolute">
    <parent link="torso"/>
    <child link="head"/>
    <origin xyz="0 0 0.35" rpy="0 0 0"/>
    <axis xyz="0 1 0"/>
    <limit lower="-0.5" upper="0.5" effort="10" velocity="1"/>
  </joint>

  <joint name="left_shoulder_joint" type="revolute">
    <parent link="torso"/>
    <child link="left_shoulder"/>
    <origin xyz="0.2 0 0.1" rpy="0 0 0"/>
    <axis xyz="1 0 0"/>
    <limit lower="-1.57" upper="1.57" effort="10" velocity="1"/>
  </joint>

  <!-- Add more joints for arms, legs, and other body parts -->
  
  <!-- IMU Sensor -->
  <gazebo reference="torso">
    <sensor type="imu" name="imu_sensor">
      <always_on>true</always_on>
      <update_rate>100</update_rate>
      <visualize>false</visualize>
      <imu>
        <angular_velocity>
          <x>
            <noise type="gaussian">
              <mean>0.0</mean>
              <stddev>2e-4</stddev>
            </noise>
          </x>
          <y>
            <noise type="gaussian">
              <mean>0.0</mean>
              <stddev>2e-4</stddev>
          </y>
          <z>
            <noise type="gaussian">
              <mean>0.0</mean>
              <stddev>2e-4</stddev>
            </noise>
          </z>
        </angular_velocity>
        <linear_acceleration>
          <x>
            <noise type="gaussian">
              <mean>0.0</mean>
              <stddev>1.7e-2</stddev>
            </noise>
          </x>
          <y>
            <noise type="gaussian">
              <mean>0.0</mean>
              <stddev>1.7e-2</stddev>
          </y>
          <z>
            <noise type="gaaussian">
              <mean>0.0</mean>
              <stddev>1.7e-2</stddev>
            </noise>
          </z>
        </linear_acceleration>
      </imu>
    </sensor>
  </gazebo>
</robot>
```

#### Step 2: Implement Balance Controller

Create a ROS 2 node for balance control:

```python
import rclpy
from rclpy.node import Node
from sensor_msgs.msg import JointState, Imu
from geometry_msgs.msg import Twist
import numpy as np
from scipy import signal

class BalanceController(Node):
    def __init__(self):
        super().__init__('balance_controller')
        
        # Subscribe to IMU data
        self.imu_subscriber = self.create_subscription(
            Imu,
            '/imu/data',
            self.imu_callback,
            10
        )
        
        # Publisher for joint commands
        self.joint_publisher = self.create_publisher(
            JointState,
            '/joint_commands',
            10
        )
        
        # Balance control parameters
        self.balance_kp = 50.0
        self.balance_kd = 10.0
        
        # Timer for control loop
        self.timer = self.create_timer(0.01, self.control_loop)
        
        # Robot state
        self.roll = 0.0
        self.pitch = 0.0
        self.roll_velocity = 0.0
        self.pitch_velocity = 0.0
        self.target_angles = {}
        
    def imu_callback(self, msg):
        # Extract orientation from IMU
        w, x, y, z = msg.orientation.w, msg.orientation.x, msg.orientation.y, msg.orientation.z
        
        # Convert quaternion to roll/pitch/yaw
        self.roll = np.arctan2(2*(w*x + y*z), 1 - 2*(x*x + y*y))
        self.pitch = np.arcsin(2*(w*y - z*x))
        
        # Extract angular velocities
        self.roll_velocity = msg.angular_velocity.x
        self.pitch_velocity = msg.angular_velocity.y
    
    def control_loop(self):
        # Calculate balance correction
        roll_correction = -self.balance_kp * self.roll - self.balance_kd * self.roll_velocity
        pitch_correction = -self.balance_kp * self.pitch - self.balance_kd * self.pitch_velocity
        
        # Create joint command message
        joint_msg = JointState()
        joint_msg.name = ['left_hip_joint', 'right_hip_joint', 'left_ankle_joint', 'right_ankle_joint']
        joint_msg.position = [roll_correction, -roll_correction, pitch_correction, -pitch_correction]
        
        self.joint_publisher.publish(joint_msg)
        
        self.get_logger().info(f'Balance corrections: roll={roll_correction:.3f}, pitch={pitch_correction:.3f}')

def main(args=None):
    rclpy.init(args=args)
    balance_controller = BalanceController()
    rclpy.spin(balance_controller)
    balance_controller.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

#### Step 3: Unity Integration

Create a Unity script to visualize the robot:

```csharp
using UnityEngine;
using Unity.Robotics.ROSTCPConnector;
using Unity.Robotics.ROSTCPConnector.MessageTypes.Sensor;
using System.Collections.Generic;

public class HumanoidVisualizer : MonoBehaviour
{
    ROSConnection ros;
    
    public Transform[] joints; // Assign in inspector
    public Dictionary<string, int> jointMap;
    
    void Start()
    {
        ros = ROSConnection.instance;
        ros.Subscribe<JointStateMsg>("/joint_states", OnJointStateReceived);
        
        // Map joint names to indices
        jointMap = new Dictionary<string, int>();
        jointMap.Add("head_joint", 0);
        jointMap.Add("left_shoulder_joint", 1);
        // Add more mappings as needed
    }
    
    void OnJointStateReceived(JointStateMsg jointState)
    {
        for (int i = 0; i < jointState.name.Count; i++)
        {
            if (jointMap.ContainsKey(jointState.name[i]))
            {
                int jointIndex = jointMap[jointState.name[i]];
                if (jointIndex < joints.Length)
                {
                    // Apply joint position to Unity transform
                    joints[jointIndex].localRotation = 
                        Quaternion.Euler(0, jointState.position[i] * Mathf.Rad2Deg, 0);
                }
            }
        }
    }
}
```

### Step 4: Complete Integration and Testing

- Test the complete system with the humanoid robot walking and maintaining balance
- Verify that sensor data is accurately simulated and transmitted
- Ensure Unity visualization matches Gazebo physics simulation
- Test interaction with objects in the environment

## Best Practices and Troubleshooting

### Best Practices for Digital Twin Development

1. **Realistic Physics Parameters**: Ensure mass, inertia, and friction values match real hardware as closely as possible.

2. **Sensor Noise Modeling**: Include realistic noise models for sensors to make training more robust:
   ```xml
   <noise type="gaussian">
     <mean>0.0</mean>
     <stddev>0.01</stddev>
   </noise>
   ```

3. **Performance Optimization**: Balance simulation accuracy with computational performance:
   - Higher update rates provide better accuracy but require more computational resources
   - Simplified collision meshes can improve performance while maintaining essential physics

4. **Modular Design**: Structure your URDF and launch files to allow easy modification of robot components.

5. **Validation**: Regularly compare simulation results with real-world tests to ensure accuracy.

### Common Issues and Solutions

1. **Robot Falls Over in Simulation**:
   - Check center of mass calculation
   - Verify joint limits and stiffness parameters
   - Adjust control loop frequencies

2. **Sensor Data Inconsistencies**:
   - Verify frame names match between URDF and ROS topics
   - Check sensor update rates are appropriate
   - Ensure transforms are properly published

3. **Performance Issues**:
   - Reduce physics update rate if possible
   - Simplify collision meshes
   - Use fewer sensor models or reduce their update rates

4. **Unity-ROS Communication Problems**:
   - Verify ROS TCP connector is properly configured
   - Check network settings and firewall rules
   - Ensure Unity and ROS are using compatible message types

### Advanced Considerations

1. **Domain Randomization**: Introduce variations in physics parameters to improve transfer learning from simulation to reality.

2. **Multi-robot Simulation**: Set up multiple robots interacting in the same environment.

3. **Complex Environments**: Create detailed worlds with realistic lighting and physics properties.

4. **AI Training Integration**: Connect simulation directly to machine learning training pipelines.

By following this module, you should have a solid understanding of digital twin technology in robotics, with hands-on experience setting up both Gazebo physics simulation and Unity visualization. The combination of these tools provides a powerful platform for developing and testing humanoid robotics applications safely and efficiently.

## Summary

In this module, we've covered:
- The fundamentals of digital twins in robotics
- How Gazebo and Unity work together to create comprehensive simulations
- Techniques for realistic physics simulation and sensor modeling
- Practical implementation steps for creating your own digital twin
- Best practices for effective simulation and testing

The next module will build on these concepts by exploring advanced AI algorithms specifically designed for humanoid robotics applications.