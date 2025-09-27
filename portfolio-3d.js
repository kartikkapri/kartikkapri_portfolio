// Portfolio 3D Effects Manager
class Portfolio3D {
    constructor() {
        this.scenes = {};
        this.renderers = {};
        this.cameras = {};
        this.animationFrames = {};
        this.theme = 'dark';
        
        this.init();
    }

    init() {
        if (typeof THREE === 'undefined') {
            console.warn('THREE.js not loaded, using fallback 3D effects');
            this.initFallbackEffects();
            return;
        }

        this.create3DSkills();
        this.create3DExperience();
        this.create3DProjects();
        this.create3DEducation();
        this.create3DCertifications();
        this.create3DContact();
        
        // Handle resize
        window.addEventListener('resize', () => this.handleResize());
    }

    initFallbackEffects() {
        // Create CSS-based 3D fallbacks
        this.createFallbackSkills();
        this.createFallbackContact();
    }

    create3DSkills() {
        const skillContainers = [
            'programming-3d', 'analytics-3d', 'business-3d',
            'web-3d', 'cloud-3d', 'soft-3d'
        ];

        skillContainers.forEach((containerId, index) => {
            const container = document.getElementById(containerId);
            if (!container) {
                console.warn(`Container ${containerId} not found`);
                return;
            }

            const scene = new THREE.Scene();
            const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
            const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
            
            renderer.setSize(120, 120);
            renderer.setClearColor(0x000000, 0);
            container.innerHTML = '';
            container.appendChild(renderer.domElement);

            // Create skill-specific 3D object
            this.createSkillObject(scene, index);
            
            camera.position.z = 3;
            
            this.scenes[containerId] = scene;
            this.cameras[containerId] = camera;
            this.renderers[containerId] = renderer;
            
            this.animateSkill(containerId);
        });
    }

    createSkillObject(scene, skillIndex) {
        const colors = [
            0xff6b35, // Programming - Orange
            0x00bfff, // Analytics - Blue
            0x32cd32, // Business - Green
            0xff69b4, // Web - Pink
            0xffd700, // Cloud - Gold
            0x9370db  // Soft Skills - Purple
        ];

        const geometries = [
            new THREE.BoxGeometry(1, 1, 1),           // Programming - Cube
            new THREE.SphereGeometry(0.7, 16, 16),    // Analytics - Sphere
            new THREE.ConeGeometry(0.7, 1.5, 8),     // Business - Cone
            new THREE.CylinderGeometry(0.7, 0.7, 1), // Web - Cylinder
            new THREE.OctahedronGeometry(0.8),        // Cloud - Octahedron
            new THREE.TetrahedronGeometry(0.9)        // Soft Skills - Tetrahedron
        ];

        const geometry = geometries[skillIndex] || new THREE.BoxGeometry(1, 1, 1);
        const material = new THREE.MeshBasicMaterial({
            color: colors[skillIndex] || 0xff6b35,
            wireframe: false,
            transparent: true,
            opacity: 0.8
        });

        const mesh = new THREE.Mesh(geometry, material);
        scene.add(mesh);

        // Add wireframe overlay
        const wireframeMaterial = new THREE.MeshBasicMaterial({
            color: colors[skillIndex] || 0xff6b35,
            wireframe: true,
            transparent: true,
            opacity: 0.3
        });
        const wireframeMesh = new THREE.Mesh(geometry, wireframeMaterial);
        scene.add(wireframeMesh);

        return { mesh, wireframeMesh };
    }

    animateSkill(containerId) {
        const animate = () => {
            this.animationFrames[containerId] = requestAnimationFrame(animate);
            
            const scene = this.scenes[containerId];
            const camera = this.cameras[containerId];
            const renderer = this.renderers[containerId];
            
            if (!scene || !camera || !renderer) return;

            // Rotate objects
            scene.children.forEach(child => {
                if (child.type === 'Mesh') {
                    child.rotation.x += 0.01;
                    child.rotation.y += 0.01;
                }
            });

            renderer.render(scene, camera);
        };
        
        animate();
    }

    create3DExperience() {
        const container = document.getElementById('experience-3d');
        if (!container) return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, 4/3, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        
        renderer.setSize(200, 150);
        renderer.setClearColor(0x000000, 0);
        container.innerHTML = '';
        container.appendChild(renderer.domElement);

        // Create briefcase/work icon
        const briefcaseGroup = new THREE.Group();
        
        // Main briefcase body
        const bodyGeometry = new THREE.BoxGeometry(1.5, 1, 0.8);
        const bodyMaterial = new THREE.MeshBasicMaterial({ color: 0x8b4513 });
        const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
        briefcaseGroup.add(body);

        // Handle
        const handleGeometry = new THREE.TorusGeometry(0.3, 0.05, 8, 16);
        const handleMaterial = new THREE.MeshBasicMaterial({ color: 0x654321 });
        const handle = new THREE.Mesh(handleGeometry, handleMaterial);
        handle.position.y = 0.7;
        handle.rotation.x = Math.PI / 2;
        briefcaseGroup.add(handle);

        scene.add(briefcaseGroup);
        camera.position.z = 3;

        this.scenes['experience-3d'] = scene;
        this.cameras['experience-3d'] = camera;
        this.renderers['experience-3d'] = renderer;

        // Animation
        const animate = () => {
            this.animationFrames['experience-3d'] = requestAnimationFrame(animate);
            briefcaseGroup.rotation.y += 0.005;
            briefcaseGroup.rotation.x = Math.sin(Date.now() * 0.001) * 0.1;
            renderer.render(scene, camera);
        };
        animate();
    }

    create3DProjects() {
        const container = document.getElementById('projects-3d');
        if (!container) return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, 5/4, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        
        renderer.setSize(250, 200);
        renderer.setClearColor(0x000000, 0);
        container.innerHTML = '';
        container.appendChild(renderer.domElement);

        // Create project cubes
        const projectGroup = new THREE.Group();
        
        for (let i = 0; i < 3; i++) {
            const geometry = new THREE.BoxGeometry(0.6, 0.6, 0.6);
            const material = new THREE.MeshBasicMaterial({
                color: [0xff6b35, 0x00bfff, 0x32cd32][i],
                transparent: true,
                opacity: 0.8
            });
            const cube = new THREE.Mesh(geometry, material);
            
            cube.position.x = (i - 1) * 1.2;
            cube.position.y = Math.sin(i * 2) * 0.3;
            
            projectGroup.add(cube);
        }

        scene.add(projectGroup);
        camera.position.z = 4;

        this.scenes['projects-3d'] = scene;
        this.cameras['projects-3d'] = camera;
        this.renderers['projects-3d'] = renderer;

        // Animation
        const animate = () => {
            this.animationFrames['projects-3d'] = requestAnimationFrame(animate);
            
            projectGroup.children.forEach((cube, index) => {
                cube.rotation.x += 0.01;
                cube.rotation.y += 0.01;
                cube.position.y = Math.sin(Date.now() * 0.001 + index) * 0.3;
            });
            
            renderer.render(scene, camera);
        };
        animate();
    }

    create3DEducation() {
        const container = document.getElementById('education-3d');
        if (!container) return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        
        renderer.setSize(180, 180);
        renderer.setClearColor(0x000000, 0);
        container.innerHTML = '';
        container.appendChild(renderer.domElement);

        // Create graduation cap
        const capGroup = new THREE.Group();
        
        // Cap base
        const baseGeometry = new THREE.CylinderGeometry(0.8, 0.8, 0.2, 16);
        const baseMaterial = new THREE.MeshBasicMaterial({ color: 0x000080 });
        const base = new THREE.Mesh(baseGeometry, baseMaterial);
        capGroup.add(base);

        // Cap top
        const topGeometry = new THREE.BoxGeometry(1.6, 0.05, 1.6);
        const topMaterial = new THREE.MeshBasicMaterial({ color: 0x000080 });
        const top = new THREE.Mesh(topGeometry, topMaterial);
        top.position.y = 0.125;
        capGroup.add(top);

        // Tassel
        const tasselGeometry = new THREE.SphereGeometry(0.1, 8, 8);
        const tasselMaterial = new THREE.MeshBasicMaterial({ color: 0xffd700 });
        const tassel = new THREE.Mesh(tasselGeometry, tasselMaterial);
        tassel.position.set(0.8, 0.15, 0.8);
        capGroup.add(tassel);

        scene.add(capGroup);
        camera.position.z = 3;

        this.scenes['education-3d'] = scene;
        this.cameras['education-3d'] = camera;
        this.renderers['education-3d'] = renderer;

        // Animation
        const animate = () => {
            this.animationFrames['education-3d'] = requestAnimationFrame(animate);
            capGroup.rotation.y += 0.005;
            tassel.position.y = 0.15 + Math.sin(Date.now() * 0.005) * 0.05;
            renderer.render(scene, camera);
        };
        animate();
    }

    create3DCertifications() {
        const container = document.getElementById('certifications-3d');
        if (!container) return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, 4/3, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        
        renderer.setSize(200, 150);
        renderer.setClearColor(0x000000, 0);
        container.innerHTML = '';
        container.appendChild(renderer.domElement);

        // Create certificate/badge
        const badgeGroup = new THREE.Group();
        
        // Badge base
        const badgeGeometry = new THREE.CylinderGeometry(0.8, 0.8, 0.1, 8);
        const badgeMaterial = new THREE.MeshBasicMaterial({ color: 0xffd700 });
        const badge = new THREE.Mesh(badgeGeometry, badgeMaterial);
        badgeGroup.add(badge);

        // Badge center
        const centerGeometry = new THREE.CylinderGeometry(0.4, 0.4, 0.12, 16);
        const centerMaterial = new THREE.MeshBasicMaterial({ color: 0xff6b35 });
        const center = new THREE.Mesh(centerGeometry, centerMaterial);
        badgeGroup.add(center);

        scene.add(badgeGroup);
        camera.position.z = 3;

        this.scenes['certifications-3d'] = scene;
        this.cameras['certifications-3d'] = camera;
        this.renderers['certifications-3d'] = renderer;

        // Animation
        const animate = () => {
            this.animationFrames['certifications-3d'] = requestAnimationFrame(animate);
            badgeGroup.rotation.y += 0.01;
            badgeGroup.rotation.z = Math.sin(Date.now() * 0.002) * 0.1;
            renderer.render(scene, camera);
        };
        animate();
    }

    create3DContact() {
        const container = document.getElementById('contact-3d');
        if (!container) return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, 5/4, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        
        renderer.setSize(250, 200);
        renderer.setClearColor(0x000000, 0);
        container.innerHTML = '';
        container.appendChild(renderer.domElement);

        // Create globe
        const globeGeometry = new THREE.SphereGeometry(1, 32, 32);
        const globeMaterial = new THREE.MeshBasicMaterial({
            color: 0x00bfff,
            wireframe: true,
            transparent: true,
            opacity: 0.6
        });
        const globe = new THREE.Mesh(globeGeometry, globeMaterial);
        scene.add(globe);

        // Add connection points
        const pointsGroup = new THREE.Group();
        for (let i = 0; i < 8; i++) {
            const pointGeometry = new THREE.SphereGeometry(0.05, 8, 8);
            const pointMaterial = new THREE.MeshBasicMaterial({ color: 0xff6b35 });
            const point = new THREE.Mesh(pointGeometry, pointMaterial);
            
            const phi = Math.acos(-1 + (2 * i) / 8);
            const theta = Math.sqrt(8 * Math.PI) * phi;
            
            point.position.setFromSphericalCoords(1.1, phi, theta);
            pointsGroup.add(point);
        }
        scene.add(pointsGroup);

        camera.position.z = 3;

        this.scenes['contact-3d'] = scene;
        this.cameras['contact-3d'] = camera;
        this.renderers['contact-3d'] = renderer;

        // Animation
        const animate = () => {
            this.animationFrames['contact-3d'] = requestAnimationFrame(animate);
            globe.rotation.y += 0.005;
            pointsGroup.rotation.y += 0.01;
            
            // Pulsing effect for points
            pointsGroup.children.forEach((point, index) => {
                const scale = 1 + Math.sin(Date.now() * 0.003 + index) * 0.3;
                point.scale.setScalar(scale);
            });
            
            renderer.render(scene, camera);
        };
        animate();
    }

    createFallbackSkills() {
        const skillContainers = [
            'programming-3d', 'analytics-3d', 'business-3d',
            'web-3d', 'cloud-3d', 'soft-3d'
        ];

        const icons = ['💻', '📊', '📈', '🌐', '☁️', '🤝'];
        
        skillContainers.forEach((containerId, index) => {
            const container = document.getElementById(containerId);
            if (!container) return;

            container.innerHTML = `
                <div style="
                    width: 100%;
                    height: 100%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 3rem;
                    animation: bounce 2s ease-in-out infinite;
                    animation-delay: ${index * 0.2}s;
                ">
                    ${icons[index]}
                </div>
            `;
        });
    }

    createFallbackContact() {
        const container = document.getElementById('contact-3d');
        if (!container) return;

        container.innerHTML = `
            <div style="
                width: 100%;
                height: 100%;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 4rem;
                animation: globeRotate 10s linear infinite;
            ">
                🌍
            </div>
        `;
    }

    updateTheme(isDark) {
        this.theme = isDark ? 'dark' : 'light';
        
        // Update 3D object colors based on theme
        Object.keys(this.scenes).forEach(sceneKey => {
            const scene = this.scenes[sceneKey];
            if (scene) {
                scene.traverse((child) => {
                    if (child.material && child.material.color) {
                        // Adjust colors for theme
                        if (!isDark) {
                            child.material.color.multiplyScalar(0.8);
                        }
                    }
                });
            }
        });
    }

    handleResize() {
        Object.keys(this.renderers).forEach(key => {
            const renderer = this.renderers[key];
            const camera = this.cameras[key];
            const container = document.getElementById(key);
            
            if (renderer && camera && container) {
                const rect = container.getBoundingClientRect();
                renderer.setSize(rect.width, rect.height);
                camera.aspect = rect.width / rect.height;
                camera.updateProjectionMatrix();
            }
        });
    }

    destroy() {
        // Clean up animations
        Object.keys(this.animationFrames).forEach(key => {
            if (this.animationFrames[key]) {
                cancelAnimationFrame(this.animationFrames[key]);
            }
        });

        // Dispose renderers
        Object.keys(this.renderers).forEach(key => {
            if (this.renderers[key]) {
                this.renderers[key].dispose();
            }
        });
    }
}

// Add bounce animation CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes bounce {
        0%, 20%, 50%, 80%, 100% {
            transform: translateY(0);
        }
        40% {
            transform: translateY(-10px);
        }
        60% {
            transform: translateY(-5px);
        }
    }
`;
document.head.appendChild(style);

// Initialize 3D portfolio with delay to ensure THREE.js is loaded
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        window.portfolio3D = new Portfolio3D();
    }, 100);
});

// Clean up on page unload
window.addEventListener('beforeunload', () => {
    if (window.portfolio3D) {
        window.portfolio3D.destroy();
    }
});