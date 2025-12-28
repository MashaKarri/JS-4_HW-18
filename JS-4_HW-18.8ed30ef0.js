let e=document.querySelector("#get-students-btn"),t=document.querySelector("#students-table tbody"),n=document.querySelector("#add-student-form"),o=document.querySelector("#name"),l=document.querySelector("#age"),u=document.querySelector("#course"),r=document.querySelector("#skills"),a=document.querySelector("#email"),d=document.querySelector("#isEnrolled");function c(){fetch("https://695192af70e1605a108a60fb.mockapi.io/students").then(e=>e.json()).then(e=>{var n;return n=e,void(t.innerHTML="",n.forEach(e=>{let n=document.createElement("tr");n.innerHTML=`
            <td>${e.id}</td>
            <td>${e.name}</td>
            <td>${e.age}</td>
            <td>${e.course}</td>
            <td>${e.skills.join(", ")}</td>
            <td>${e.email}</td>
            <td>${e.isEnrolled?"Так":"Ні"}</td>
            <td>
                <button class="update-btn">\u{41E}\u{43D}\u{43E}\u{432}\u{438}\u{442}\u{438}</button>
                <button class="delete-btn">\u{412}\u{438}\u{434}\u{430}\u{43B}\u{438}\u{442}\u{438}</button>
            </td>
        `,t.appendChild(n),n.querySelector(".update-btn").addEventListener("click",()=>{var t;let n,o,l,u,r,a,d;return t=e.id,n=prompt("Введіть нове ім'я"),o=prompt("Введіть новий вік"),l=prompt("Введіть новий курс"),u=prompt("Введіть нові навички (через кому)"),r=prompt("Введіть новий email"),a=confirm("Чи записаний студент?"),d={},void(null!==n&&(d.name=n),null!==o&&(d.age=Number(o)),null!==l&&(d.course=l),null!==u&&(d.skills=u.split(",").map(e=>e.trim())),null!==r&&(d.email=r),d.isEnrolled=a,fetch(`https://695192af70e1605a108a60fb.mockapi.io/students/${t}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(d)}).then(e=>e.json()).then(e=>{console.info("Студента оновлено!",e),c()}).catch(e=>console.warn("Помилка оновлення студента",e)))}),n.querySelector(".delete-btn").addEventListener("click",()=>{var t;return t=e.id,void fetch(`https://695192af70e1605a108a60fb.mockapi.io/students/${t}`,{method:"DELETE"}).then(()=>{console.info("Студента видалено!"),c()}).catch(e=>console.warn("Помилка видалення студента",e))})}))}).catch(e=>console.warn("Помилка отримання студентів",e))}e.addEventListener("click",c),n.addEventListener("submit",function(e){e.preventDefault(),fetch("https://695192af70e1605a108a60fb.mockapi.io/students",{method:"POST",body:JSON.stringify({name:o.value,age:Number(l.value),course:u.value,skills:r.value.split(",").map(e=>e.trim()),email:a.value,isEnrolled:d.checked}),headers:{"Content-Type":"application/json; charset=UTF-8"}}).then(e=>e.json()).then(e=>{console.info("Студента додано!",e),c(),n.reset()}).catch(e=>console.warn("Помилка додавання студента",e))});
//# sourceMappingURL=JS-4_HW-18.8ed30ef0.js.map
