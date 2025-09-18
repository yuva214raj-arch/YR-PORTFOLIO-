<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Portfolio | YourName</title>
  <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet">
</head>
<body class="bg-gray-50 text-gray-900">
  <header class="max-w-6xl mx-auto px-6 sm:px-8 py-8 flex items-center justify-between">
    <div class="text-2xl font-extrabold">YourName</div>
    <nav class="space-x-4 hidden md:flex">
      <a href="#projects" class="hover:underline">Projects</a>
      <a href="#about" class="hover:underline">About</a>
      <a href="#skills" class="hover:underline">Skills</a>
      <a href="#contact" class="hover:underline">Contact</a>
    </nav>
  </header>

  <main class="max-w-6xl mx-auto px-6 sm:px-8">
    <!-- Hero -->
    <section class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center pt-8">
      <div>
        <h1 class="text-4xl sm:text-5xl font-extrabold leading-tight">
          Hi, I’m YourName — a product-focused engineer who builds delightful web experiences.
        </h1>
        <p class="mt-4 text-lg text-gray-600">
          I design and ship thoughtful, accessible interfaces and scalable systems. Currently available for freelance and contract work.
        </p>
        <div class="mt-6 flex gap-3">
          <a href="#contact" class="px-5 py-3 rounded-2xl bg-gray-900 text-white font-medium shadow-md hover:opacity-95">Contact me</a>
          <a href="resume.pdf" target="_blank" class="px-5 py-3 rounded-2xl border border-gray-200 hover:bg-gray-100">View resume</a>
        </div>
      </div>
      <div class="rounded-2xl overflow-hidden shadow-2xl bg-white">
        <img src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=60" alt="hero" class="w-full h-80 object-cover">
      </div>
    </section>

    <!-- Projects -->
    <section id="projects" class="mt-16">
      <h2 class="text-2xl font-bold">Selected projects</h2>
      <p class="mt-2 text-gray-600">A selection of recent work.</p>
      <div class="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div class="rounded-2xl overflow-hidden shadow bg-white border">
          <img src="https://images.unsplash.com/photo-1527689368864-3a821dbccc34?auto=format&fit=crop&w=1200&q=60" class="h-40 w-full object-cover" alt="Project Aurora">
          <div class="p-4">
            <h3 class="font-semibold text-lg">Project Aurora</h3>
            <p class="mt-2 text-sm text-gray-600">A responsive web app with realtime data visualizations and user auth.</p>
          </div>
        </div>
        <div class="rounded-2xl overflow-hidden shadow bg-white border">
          <img src="https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1200&q=60" class="h-40 w-full object-cover" alt="Mobile Notes">
          <div class="p-4">
            <h3 class="font-semibold text-lg">Mobile Notes</h3>
            <p class="mt-2 text-sm text-gray-600">Cross-platform note-taking app with offline sync and encryption.</p>
          </div>
        </div>
        <div class="rounded-2xl overflow-hidden shadow bg-white border">
          <img src="https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&w=1200&q=60" class="h-40 w-full object-cover" alt="Design System Kit">
          <div class="p-4">
            <h3 class="font-semibold text-lg">Design System Kit</h3>
            <p class="mt-2 text-sm text-gray-600">A reusable component library and documentation site.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- About -->
    <section id="about" class="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
      <div class="md:col-span-2">
        <h2 class="text-2xl font-bold">About me</h2>
        <p class="mt-4 text-gray-700">
          I’m a software engineer with experience building design systems, data products, and consumer-facing UIs.
        </p>
      </div>
      <aside class="p-4 rounded-2xl bg-white shadow border">
        <h4 class="font-semibold">Quick facts</h4>
        <ul class="mt-3 text-gray-700 space-y-2">
          <li><strong>Experience:</strong> 5+ years</li>
          <li><strong>Looking for:</strong> Remote work</li>
          <li><strong>Open to:</strong> Contract & Full-time</li>
        </ul>
      </aside>
    </section>

    <!-- Skills -->
    <section id="skills" class="mt-16">
      <h2 class="text-2xl font-bold">Skills</h2>
      <div class="mt-4 flex flex-wrap gap-3">
        <span class="px-3 py-2 border rounded-full text-sm bg-white shadow-sm">JavaScript (ES6+)</span>
        <span class="px-3 py-2 border rounded-full text-sm bg-white shadow-sm">React & Next.js</span>
        <span class="px-3 py-2 border rounded-full text-sm bg-white shadow-sm">TypeScript</span>
        <span class="px-3 py-2 border rounded-full text-sm bg-white shadow-sm">Node.js / Express</span>
        <span class="px-3 py-2 border rounded-full text-sm bg-white shadow-sm">Postgres / MongoDB</span>
        <span class="px-3 py-2 border rounded-full text-sm bg-white shadow-sm">Tailwind CSS</span>
      </div>
    </section>

    <!-- Contact -->
    <section id="contact" class="mt-16 mb-24 grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
      <div>
        <h2 class="text-2xl font-bold">Get in touch</h2>
        <form action="mailto:your.email@example.com" method="post" enctype="text/plain" class="mt-6 space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700">Name</label>
            <input type="text" name="name" required class="mt-1 block w-full rounded-md border px-3 py-2" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700">Email</label>
            <input type="email" name="email" required class="mt-1 block w-full rounded-md border px-3 py-2" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700">Message</label>
            <textarea name="message" rows="5" required class="mt-1 block w-full rounded-md border px-3 py-2"></textarea>
          </div>
          <button type="submit" class="px-5 py-3 rounded-2xl bg-gray-900 text-white font-medium">Send message</button>
        </form>
      </div>
      <div class="p-6 rounded-2xl bg-white shadow border">
        <h3 class="font-semibold">Other ways to connect</h3>
        <ul class="mt-4 space-y-3 text-gray-700">
          <li>LinkedIn: <a href="#" class="underline">your-linkedin</a></li>
          <li>GitHub: <a href="#" class="underline">your-github</a></li>
          <li>Twitter: <a href="#" class="underline">@yourhandle</a></li>
        </ul>
      </div>
    </section>

    <footer class="py-8 text-center text-sm text-gray-600">
      © <script>document.write(new Date().getFullYear())</script> YourName — Built with HTML & Tailwind
    </footer>
  </main>
</body>
</html>
