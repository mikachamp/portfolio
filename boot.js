// Runs before the first paint: chooses the 3D layout at once, so the page never jumps when the core appears.
// Without scripts, or on a very small or zoomed screen, the quick read stays.
if (location.hash !== '#plain' && window.top === window && innerWidth >= 340 && innerHeight >= 480 && 'WebGL2RenderingContext' in window) document.body.classList.add('live');
