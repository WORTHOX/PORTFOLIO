# Prism Backup - Original Designs

## HomeLanding (Rectangular - REFERENCE)
**Geometry:** `boxGeometry args={[1.8, 4.5, 1.8]}`
**Main Color:** `#a0c0ff` (soft blue)
**Wireframe Color:** `#00f3ff` (cyan)
**Properties:**
- metalness: 0.4
- roughness: 0.2
- chromaticAberration: 0.3 + (scrollProgress * 2)
- distortion: 0.2 + (scrollProgress * 2)

---

## ProjectsLanding (Icosahedron → Rectangular)
**OLD Geometry:** `icosahedronGeometry args={[2.2, 0]}`
**Main Color:** `#ffffff` (pure white) ✅ KEEP
**Wireframe Color:** `#505050` (gray) ✅ KEEP
**Properties:**
- metalness: 0.6
- roughness: 0.1
- chromaticAberration: 0.5 + (scrollProgress * 2)
- distortion: 0.4 + (scrollProgress * 2)

---

## WorksLanding (Octahedron → Rectangular)
**OLD Geometry:** `octahedronGeometry args={[2.5, 0]}`
**Main Color:** `#00fa9a` (medium spring green) ✅ KEEP
**Wireframe Color:** `#ccffcc` (light green) ✅ KEEP
**Properties:**
- metalness: 0.5
- roughness: 0.1
- chromaticAberration: 0.4 + (scrollProgress * 2)
- distortion: 0.2 + (scrollProgress * 2)

---

## InterestsLanding (TorusKnot → Rectangular)
**OLD Geometry:** `torusKnotGeometry args={[1.3, 0.4, 128, 32]}`
**Main Color:** `#ff00cc` (neon pink) ✅ KEEP
**Wireframe Color:** `#00f3ff` (cyan) ✅ KEEP
**Properties:**
- metalness: 0.5
- roughness: 0.15
- chromaticAberration: 0.6 + (scrollProgress * 2)
- distortion: 0.5 + (scrollProgress * 2)

---

## Standardization Plan

Replace all geometries with:
```jsx
<boxGeometry args={[1.8, 4.5, 1.8]} />
```

**CRITICAL:** Keep each page's unique colors and material properties!
