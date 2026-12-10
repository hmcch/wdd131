// All the routes
const scooterRoutes = [
    {
        id: 1,
        name: ' “Historic Center” ',
        location: 'Cuauhtémoc, México City',
        difficulty: 'Easy',
        description: 'A classic tour through some of the most emblematic historical buildings',
        imageUrl: 'https://images.unsplash.com/photo-1585464231875-d9ef1f5ad396?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
    },
    {
        id: 2,
        name: 'Chapultepec Castle',
        location: 'Miguel Hidalgo, México City',
        difficulty: 'Intermediate',
        description: 'An amazing castle that is surrounded by a huge forest along a lake.',
        imageUrl: 'https://www.chapultepec.com.mx/imagenes/contenido/main_CastilloChapultepec.jpg'
    },
    {
        id: 3,
        name: 'Basílica de Guadalupe',
        location: 'Gustavo A. Madero, México City',
        difficulty: 'High',
        description: 'The biggest catholic building in Mexico that receives hundreds of thousands of visitors every year ',
        imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Mexico_city_Insigne_y_Nacional_Bas%C3%ADlica_de_Santa_Mar%C3%ADa_de_Guadalupe.JPG/250px-Mexico_city_Insigne_y_Nacional_Bas%C3%ADlica_de_Santa_Mar%C3%ADa_de_Guadalupe.JPG?utm_source=commons.wikimedia.org&utm_campaign=parser&utm_content=thumbnail'
    }
];

// Functions

// 1. Display Routes (For routes.html) 
function renderRoutes(data) {
    const grid = document.getElementById('routesGrid');
    if (!grid) return;

    grid.innerHTML = data.map(function (route) {
        return `
        <div class="route-card">
            <div class="route-image-container">
                <img src="${route.imageUrl}" class="route-image" alt="${route.name}">
            </div>
            <div class="route-content">
                <h3 class="route-name">${route.name}</h3>
                <p class="route-description">${route.description}</p>
                </div>
        </div>`;
    }).join('');
}

// 2. Form Function (For contact.html)
function setupJoinForm() {
    const joinForm = document.getElementById('joinForm');
    if (!joinForm) return;

    joinForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const firstName = document.getElementById('firstName').value.trim();
        const lastName = document.getElementById('lastName').value.trim();

        if (firstName && lastName) {
            localStorage.setItem('memberName', firstName + " " + lastName);
            document.getElementById('successName').textContent = firstName;
            document.getElementById('registrationForm').classList.add('hidden');
            document.getElementById('successMessage').classList.remove('hidden');
        }
    });
}

// 3. To display welcome back message (For index.html)
function displayWelcome() {
    const welcomeBadge = document.getElementById('welcomeMessage');
    const storedName = localStorage.getItem('memberName');

    if (welcomeBadge && storedName) {
        welcomeBadge.innerHTML = `¡Welcome back, <strong>${storedName}</strong>! 🛵`;
        welcomeBadge.classList.remove('hidden');
    }
}

//  (DOMContentLoaded)

// 1. Wait for html loading before executing
document.addEventListener('DOMContentLoaded', function () {
    displayWelcome();// 2. Activate the welcome message and applies localStorage in case is a previous user/costumer
    setupJoinForm(); // 3. Prepare the form so it can be ready when the user clicks Submit Form

    const diffFilter = document.getElementById('difficultyFilter');
    if (document.getElementById('routesGrid')) {// 4. Check if the user is on the Routes page to show the routes information, otherwise do no show anything related to it
        renderRoutes(scooterRoutes); // List of all the routes with its information (images and text)

        if (diffFilter) {
            diffFilter.addEventListener('change', function (e) {
                const selected = e.target.value;
                const filtered = scooterRoutes.filter(function (r) {
                    return selected === 'all' || r.difficulty === selected;
                });
                renderRoutes(filtered);
            });
        }

    }

    // Declare elements by Id, so it can be used along with HTML 
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const mobileNav = document.getElementById('mobileNav');
    const menuIcon = document.getElementById('menuIcon');
    const closeIcon = document.getElementById('closeIcon');

    if (mobileBtn && mobileNav) {// 1. When MobileView open or close the list
        mobileBtn.addEventListener('click', function () {
            mobileNav.classList.toggle('hidden');

            // 2. If the icon are find the...
            if (menuIcon && closeIcon) {
                menuIcon.classList.toggle('hidden');// 3. Hide the hamburger icon
                closeIcon.classList.toggle('hidden');// 4. Display the X icon, when click it is hidden
            }
        });
    }
});

const lastModified = document.getElementById("lastModified");
if (lastModified) {
    lastModified.textContent = document.lastModified;
}