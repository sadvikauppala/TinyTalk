# TinyTalk 🫧🐢

TinyTalk is an interactive, AI-powered "ocean explorer" application designed to introduce children (ages 5-8) to marine life through fun, conversational learning. Users can chat with "Zubi," a friendly cartoon turtle, about underwater scenes using their voice or text.

## 🎯 Project Goal
To create a safe, engaging, and educational environment where children can explore an underwater world, ask questions, and see visual highlights of marine creatures triggered by their conversation.

## 🚀 Technical Stack
- **Frontend**: React (Vite)
- **Styling**: Tailwind CSS
- **APIs**: Web Speech API (Speech Recognition & Synthesis)

## ✨ Main Features

### 1. **Interactive AI Guide (Coco)**
- Coco is powered by Gemini 2.5 Flash with a customized persona.
- **System Instructions**: Configured to be friendly, simplified for 5-8 year olds, and focused on the current ocean scene.
- **Short Responses**: Designed for kids with a 1-2 sentence limit to keep the flow fast and engaging.

### 2. **Voice Interaction**
- **Speech Recognition**: Children can talk naturally to Zubi using their microphone.
- **Speech Synthesis**: Zubi "talks back" with a child-friendly voice, bringing the character to life.

### 3. **Visual Highlights (Hotspots)**
- When a child mentions a specific animal (e.g., "fish," "coral"), the AI triggers a **Function Call**.
- The app then highlights the corresponding area in the image with an animated pulse effect.

### 4. **Animated Ocean Theme**
- Custom CSS animations for:
  - **Floating Bubbles**: Decorative background elements.
  - **Swimming Fish**: A background fish that glides across the screen.
  - **Crawling Crab**: A fun crab that moves along the input bar.
- **Glassmorphism**: A modern UI style using semi-transparent backgrounds and blurs.

## 📂 Project Structure

- `src/utils/geminiApi.js`: Handles Google Generative AI initialization, system instructions, and tool (function calling) definitions.
- `src/components/`:
  - `ImageSection.jsx`: Displays the ocean scene and the active highlight pulse.
  - `AvatarSection.jsx`: Shows Zubi's character and the speech bubble.
  - `InputBar.jsx`: Features the mic toggle, text input, and the crawling crab animation.
  - `StatusIndicator.jsx`: Shows when the AI is "thinking" or "listening."
- `src/hooks/`:
  - `useSpeechRecognition.js`: Custom hook for managing the Web Speech API recognition lifecycle.
  - `useSpeechSynthesis.js`: Custom hook for converting AI text responses into audio.

## 🛠️ How it was Built
1. **Persona Design**: Defined a specific system prompt for Gemini to act as "Zubi."
2. **Contextual Intelligence**: Provided Gemini with a clear description of the image content so it knows exactly what to talk about.
3. **Multimodal Feedback**: Integrated voice, text, and visual animations to create a rich interactive experience.
4. **Child-Friendly UI**: Used vibrant colors, large buttons, and animations to keep young users occupied and curious.
