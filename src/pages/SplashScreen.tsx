import logo from "@/assets/moodfuel-logo.png"; // Make sure you add your logo file in src/assets/
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function SplashScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/login");
    }, 3000); // After 3 seconds, go to login screen
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-purple-400 via-pink-400 to-blue-400">
      <img
        src={logo}
        alt="MoodFuel Logo"
        className="w-40 h-40 mb-6 rounded-full shadow-lg animate-pulse"
      />
      <h1 className="text-4xl font-bold text-white tracking-wider">MoodFuel</h1>
      <p className="text-white/80 mt-2 text-lg">Fuel your mood, feed your mind</p>
    </div>
  );
}
