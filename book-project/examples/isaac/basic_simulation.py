#!/usr/bin/env python3

"""
Isaac Sim Basic Robot Simulation
This script demonstrates how to create a basic robot simulation in Isaac Sim
"""

import omni
from omni.isaac.core import World
from omni.isaac.core.utils.stage import add_reference_to_stage
from omni.isaac.core.utils.nucleus import get_assets_root_path
from omni.isaac.core.utils.carb import set_carb_setting
from omni.isaac.core.objects import DynamicCuboid
from omni.isaac.wheeled_robots.robots import WheeledRobot
from omni.isaac.core.controllers import DifferentialMotionController
import numpy as np
import carb


class IsaacSimRobot:
    def __init__(self):
        # Set up Isaac Sim settings
        set_carb_setting("/persistent/isaac/omnigraph/use_legacy_schema", True)
        
        # Create world instance
        self.world = World(stage_units_in_meters=1.0)
        
        # Add a ground plane
        self.world.scene.add_default_ground_plane()
        
        # Add a simple robot (replace with actual robot asset if available)
        self.robot = self.world.scene.add(
            WheeledRobot(
                prim_path="/World/WheeledRobot",
                name="my_wheeled_robot",
                wheel_dof_names=["left_wheel_joint", "right_wheel_joint"],
                create_robot=True,
                usd_path=f"{get_assets_root_path()}/Isaac/Robots/TurtleBot/turtlebot3_wheel.usd",
                position=np.array([0, 0, 0.2]),
                orientation=np.array([0, 0, 0, 1]),
            )
        )
        
        # Add some objects to interact with
        self.obstacle1 = self.world.scene.add(
            DynamicCuboid(
                prim_path="/World/obstacle1",
                name="obstacle1",
                position=np.array([1.0, 1.0, 0.5]),
                size=0.5,
                color=np.array([0.8, 0.2, 0.2])
            )
        )
        
        self.obstacle2 = self.world.scene.add(
            DynamicCuboid(
                prim_path="/World/obstacle2",
                name="obstacle2",
                position=np.array([-1.0, -1.0, 0.5]),
                size=0.5,
                color=np.array([0.2, 0.2, 0.8])
            )
        )
        
        # Create motion controller for the robot
        self.motion_controller = DifferentialMotionController(
            name="simple_motion_controller",
            wheel_radius=0.03,  # Adjust based on your robot
            wheel_base=0.185   # Adjust based on your robot
        )
        
    def run_simulation(self):
        """Run the simulation loop"""
        self.world.reset()
        
        # Simulation parameters
        lin_velocity = 0.5  # m/s
        ang_velocity = 0.5  # rad/s
        
        for i in range(1000):  # Run for 1000 steps
            if i % 100 == 0:
                # Change direction periodically
                lin_velocity = -lin_velocity
                ang_velocity = -ang_velocity
                
            # Step the world
            self.world.step(render=True)
            
            # Apply motion to the robot
            if self.world.is_playing():
                # Set the robot's velocity
                self.motion_controller.forward_command(
                    world=self.world,
                    input_type="velocities",
                    values=[lin_velocity, ang_velocity]
                )
                
            if i % 100 == 0:
                # Print robot position periodically
                position, orientation = self.robot.get_world_pose()
                print(f"Step {i}: Robot position: {position}")

    def cleanup(self):
        """Clean up the simulation"""
        self.world.clear()
        

def main():
    # Initialize Isaac Sim
    simulation = IsaacSimRobot()
    
    try:
        # Run the simulation
        simulation.run_simulation()
    except KeyboardInterrupt:
        print("Simulation interrupted by user")
    finally:
        # Clean up
        simulation.cleanup()


if __name__ == "__main__":
    main()