



Hole Project colors are :

| Role           | Hex Code  | Closest Tailwind Color | Suggested Class                     |
| -------------- | --------- | ---------------------- | ----------------------------------- |
| **Text**       | `#141d38` | `blue-950`             | `text-blue-950`                     |
| **Background** | `#e9edfc` | `indigo-50`            | `bg-indigo-50`                      |
| **Primary**    | `#fcda31` | `yellow-400`           | `bg-yellow-400` / `text-yellow-400` |
| **Secondary**  | `#141d38` | `blue-950`             | `bg-blue-950` / `text-blue-950`     |
| **Accent**     | `#04952f` | `green-700`            | `bg-green-700` / `text-green-700`   |




buttons type of styles 
  <!-- 1. Gradient Slide Button -->
  <button class="relative inline-block px-8 py-3 font-semibold text-white rounded-lg overflow-hidden bg-gradient-to-r from-purple-500 to-indigo-500 group">
    <span class="absolute inset-0 w-0 bg-white opacity-10 transition-all group-hover:w-full"></span>
    <span class="relative">Gradient Slide</span>
  </button>

  <!-- 2. Scale & Shadow Button -->
  <button class="px-8 py-3 bg-blue-500 text-white font-bold rounded-lg shadow-lg transform transition duration-300 hover:scale-105 hover:shadow-2xl">
    Scale & Shadow
  </button>

  <!-- 3. Glow Button -->
  <button class="px-8 py-3 bg-pink-500 text-white font-bold rounded-lg relative transition-all duration-300 hover:shadow-[0_0_20px_#ec4899] hover:scale-105">
    Glow
  </button>

  <!-- 4. Border Slide -->
  <button class="relative px-8 py-3 font-semibold text-blue-500 border-2 border-blue-500 rounded-lg overflow-hidden transition-all duration-300 hover:text-white hover:bg-blue-500">
    <span class="absolute inset-0 w-0 bg-blue-500 transition-all duration-300 hover:w-full -z-10"></span>
    Border Slide
  </button>

  <!-- 5. Bounce Button -->
  <button class="px-8 py-3 bg-green-500 text-white font-bold rounded-lg transform transition duration-300 hover:scale-110 hover:-translate-y-1">
    Bounce
  </button>

  <!-- 6. Rotate Icon Button -->
  <button class="flex items-center gap-2 px-8 py-3 bg-yellow-500 text-white font-semibold rounded-lg transition-all duration-300 hover:rotate-3 hover:scale-105">
    <span>Rotate</span>
    <svg class="w-5 h-5 transition-transform duration-300 group-hover:rotate-45" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M12 5l7 7-7 7"/></svg>
  </button>

  <!-- 7. Pulse Button -->
  <button class="px-8 py-3 bg-purple-600 text-white font-bold rounded-lg transition-all duration-300 hover:scale-105 hover:animate-pulse">
    Pulse
  </button>

  <!-- 8. Wobble Button -->
  <button class="px-8 py-3 bg-indigo-500 text-white font-semibold rounded-lg transition-transform duration-500 hover:rotate-2 hover:-rotate-2 hover:scale-105">
    Wobble
  </button>

  <!-- 9. Text Slide -->
  <button class="relative px-8 py-3 border-2 border-yellow-500 text-yellow-500 font-semibold rounded-lg overflow-hidden group">
    <span class="absolute left-0 top-0 w-0 h-full bg-yellow-500 transition-all duration-300 group-hover:w-full -z-10"></span>
    <span class="relative group-hover:text-white transition-colors duration-300">Text Slide</span>
  </button>

<!-- Opposite Text Slide (Background Retract) -->
<button class="relative px-8 py-3 border-2 border-yellow-500 text-white font-semibold rounded-lg overflow-hidden group">
  <!-- Initial filled background -->
  <span class="absolute inset-0 w-full h-full bg-yellow-500 transition-all duration-300 group-hover:w-0"></span>
  <!-- Text -->
  <span class="relative group-hover:text-yellow-500 transition-colors duration-300">Text Slide Reverse</span>
</button>


  <!-- 10. Skew Button -->
  <button class="px-8 py-3 bg-gradient-to-r from-yellow-400 to-red-500 text-white font-bold rounded-lg transform transition-all duration-300 hover:skew-x-12 hover:scale-105">
    Skew
  </button>