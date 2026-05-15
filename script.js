// AOS Animation

AOS.init({
    duration:1000,
    once:true
});


// FILTER PROJECTS

function filterProjects(category){

    let projects = document.querySelectorAll('.project-item');

    let buttons = document.querySelectorAll('.filter-btn');

    buttons.forEach(btn=>{
        btn.classList.remove('active');
    });

    event.target.classList.add('active');

    projects.forEach(project=>{

        if(category === 'all'){
            project.style.display = 'block';
        }

        else if(project.classList.contains(category)){
            project.style.display = 'block';
        }

        else{
            project.style.display = 'none';
        }

    });

}