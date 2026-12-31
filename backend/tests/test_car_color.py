import sys
from pathlib import Path
import numpy as np

BASE_DIR = Path(__file__).resolve().parent.parent
if str(BASE_DIR) not in sys.path:
    sys.path.insert(0, str(BASE_DIR))

from src.parking_engine import ParkingEngine, classify_vehicle_color


def make_solid_frame(bgr_color, width=200, height=200):
    frame = np.zeros((height, width, 3), dtype=np.uint8)
    frame[:, :] = bgr_color
    return frame


def test_classify_vehicle_color():
    # Chromatic BGR samples
    assert classify_vehicle_color(make_solid_frame((30, 30, 210)), [20, 20, 140, 140]) == "red"
    assert classify_vehicle_color(make_solid_frame((210, 80, 30)), [20, 20, 140, 140]) == "blue"
    assert classify_vehicle_color(make_solid_frame((50, 175, 45)), [20, 20, 140, 140]) == "green"
    assert classify_vehicle_color(make_solid_frame((30, 210, 225)), [20, 20, 140, 140]) == "yellow"

    # Achromatic BGR samples
    assert classify_vehicle_color(make_solid_frame((235, 235, 235)), [20, 20, 140, 140]) == "white"
    assert classify_vehicle_color(make_solid_frame((135, 135, 135)), [20, 20, 140, 140]) == "silver"
    assert classify_vehicle_color(make_solid_frame((85, 85, 85)), [20, 20, 140, 140]) == "gray"
    assert classify_vehicle_color(make_solid_frame((28, 28, 28)), [20, 20, 140, 140]) == "black"

    # Edge cases
    assert classify_vehicle_color(None, [0, 0, 50, 50]) is None
    assert classify_vehicle_color(make_solid_frame((200, 200, 200)), [10, 10, 12, 12]) is None


def test_engine_car_color_lifecycle():
    slots = [{"id": 1, "camera_id": "cam1", "points": [[20, 20], [140, 20], [140, 140], [20, 140]]}]
    engine = ParkingEngine(camera_id="cam1", slots=slots, overlap_threshold=0.20)

    red_frame = make_solid_frame((30, 30, 210))
    det = [{"class_id": 2, "class_name": "Car", "confidence": 0.9, "bbox": [25, 25, 135, 135]}]

    # Hysteresis requires 3 consecutive detections to flip occupied=True
    for _ in range(3):
        engine.evaluate_frame(red_frame, det)

    status = engine.get_summary_status()
    assert status["slots"][0]["occupied"] is True
    assert status["slots"][0]["car_color"] == "red"

    # 4 consecutive vacant frames clear occupancy and car_color
    for _ in range(4):
        engine.evaluate_frame(red_frame, [])

    vacant_status = engine.get_summary_status()
    assert vacant_status["slots"][0]["occupied"] is False
    assert vacant_status["slots"][0]["car_color"] is None


if __name__ == "__main__":
    test_classify_vehicle_color()
    test_engine_car_color_lifecycle()
    print("[Test Car Color] SUCCESS: All vehicle color tests passed!")
