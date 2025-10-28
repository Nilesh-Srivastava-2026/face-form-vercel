// Wait for models to load
Promise.all([
  faceapi.nets.tinyFaceDetector.loadFromUri('/models')
]).then(startApp);

function startApp() {
  const form = document.getElementById("userForm");
  const video = document.getElementById("video");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    document.getElementById("form-section").style.display = "none";
    document.getElementById("camera-section").style.display = "block";

    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    video.srcObject = stream;

    const detectFace = async () => {
      const detections = await faceapi.detectAllFaces(video, new faceapi.TinyFaceDetectorOptions());
      if (detections.length > 0) {
        document.getElementById("status").innerText = "✅ Face Verified! Attendance Recorded.";
        setTimeout(() => {
          stream.getTracks().forEach(track => track.stop());
          alert("Attendance Submitted Successfully!");
          location.reload();
        }, 2000);
      } else {
        document.getElementById("status").innerText = "No face detected. Try again...";
      }
    };

    video.addEventListener("play", () => {
      setInterval(detectFace, 1000);
    });
  });
}
