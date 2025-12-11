#!/usr/bin/env python3

"""
ROS2 Parameters Example
This example demonstrates how to use parameters in ROS2
"""

import rclpy
from rclpy.node import Node
from rclpy.parameter import Parameter
from rclpy.qos import qos_profile_system_default
from std_msgs.msg import String
from rclpy.parameter_service import SetParametersResult


class ParametersNode(Node):

    def __init__(self):
        super().__init__('parameters_node')
        
        # Declare parameters with default values and descriptions
        self.declare_parameter('robot_name', 'turtlebot')
        self.declare_parameter('max_velocity', 0.5)
        self.declare_parameter('operating_mode', 'autonomous')
        self.declare_parameter('sensors_enabled', True)
        self.declare_parameter('waypoints', [0.0, 0.0, 1.0, 1.0])  # x, y, x, y
        
        # Create a publisher to output parameter changes
        self.pub = self.create_publisher(String, 'parameter_changes', 10)
        
        # Set up parameter callback to handle dynamic parameter changes
        self.add_on_set_parameters_callback(self.parameters_callback)
        
        # Timer to periodically check parameters
        self.timer = self.create_timer(2.0, self.check_parameters)
        
        self.get_logger().info('Parameters node initialized')
        
    def parameters_callback(self, params):
        """Callback for handling parameter changes"""
        for param in params:
            msg = String()
            msg.data = f'Parameter {param.name} changed to {param.value}'
            self.pub.publish(msg)
            self.get_logger().info(f'Published: {msg.data}')
        return SetParametersResult(successful=True)
        
    def check_parameters(self):
        """Periodically check parameter values"""
        robot_name = self.get_parameter('robot_name').value
        max_velocity = self.get_parameter('max_velocity').value
        operating_mode = self.get_parameter('operating_mode').value
        sensors_enabled = self.get_parameter('sensors_enabled').value
        waypoints = self.get_parameter('waypoints').value
        
        self.get_logger().info(
            f'Current parameters - Name: {robot_name}, '
            f'Max Vel: {max_velocity}, Mode: {operating_mode}, '
            f'Sensors: {sensors_enabled}, Waypoints: {waypoints}'
        )


def main(args=None):
    rclpy.init(args=args)

    node = ParametersNode()
    
    # Example of setting parameters programmatically
    def set_parameters_example():
        # Wait a bit before setting parameters
        from time import sleep
        sleep(3)
        
        # Set some parameters
        node.set_parameters([
            Parameter('robot_name', Parameter.Type.STRING, 'husky'),
            Parameter('max_velocity', Parameter.Type.DOUBLE, 1.0),
            Parameter('operating_mode', Parameter.Type.STRING, 'teleop')
        ])
    
    import threading
    param_thread = threading.Thread(target=set_parameters_example)
    param_thread.start()
    
    try:
        rclpy.spin(node)
    except KeyboardInterrupt:
        pass
    finally:
        node.destroy_node()
        rclpy.shutdown()
        param_thread.join()


if __name__ == '__main__':
    main()