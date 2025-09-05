const buttonshow=()=>{
    fetch("https://openapi.programming-hero.com/api/levels/all")
    .then(res=> res.json())
    .then(data=>displaybutton (data.data))
    
        
}
const remuve=()=>{
    const activeremuve=document.querySelectorAll(".remuveactive")
// 
activeremuve.forEach(btnn=> btnn.classList.remove("active"))
}

const loadbutton=(id)=>{
    
    const url=`https://openapi.programming-hero.com/api/level/${id}`
    fetch(url)
    .then((res=>res.json()))
    .then(json=> {
        const activebtn=document.getElementById(`activeclassbtn-${id}`)
        activebtn.classList.add("active")
        // console.log(activebtn)
        loadlesson(json.data)
    })
    remuve()
    
}


const showmodal=(id)=>{
    const url=`https://openapi.programming-hero.com/api/word/${id}`
    fetch(url)
    .then(res=>res.json())
    .then(dataa=>showmodalbtn(dataa.data))

}
const showmodalbtn = (modall) => {
    const getmodalid = document.getElementById("modalldekabo");
getmodalid.innerHTML = `
        <div class="w-[400px] h-[500px] bg-slate-300 pt-8 pl-5 space-y-5">
            <h1 class="text-4xl font-bold">${modall.meaning}</h1>

            <div>
                <h2 class="text-2xl font-semibold">Meaning</h2>
                <p class="text-xl">${modall.meaning}</p>
            </div>

            <div>
                <h2 class="text-2xl font-semibold">Example</h2>
                <p class="text-xl">${modall.sentence}</p>
            </div>

            <div>
                <h2 class="text-2xl font-semibold">সমার্থক শব্দ</h2>
                <div class="w-50 grid grid-cols-3 gap-2 bg-white p-2 rounded">
                <p>${modall.synonyms}</p>
                </div>
            </div>
        </div>
    `;

    // modal খোলা
    document.getElementById("my_modal_5").showModal();
};

const loadlesson=(displays)=>{
    const lessoncontainer=document.getElementById("loadlesson")
    lessoncontainer.innerHTML=" ";

    if (displays.length ===0) {
        lessoncontainer.innerHTML=`<div class="grid-cols-1 text-center col-span-3">
        <p>sorry এখনো কোন Lesson add nei</p>
        <h1 class="text-4xl text-green-400"> next একটি Lesson Select করুন।</h1>
    </div>`
    return;
        
    }

    for(let display of displays){
         
        const divbtn=document.createElement("div")

        divbtn.innerHTML=`<div class=" w-[450px] h-[200px] bg-white border-2  border-gray-600 p-8 ">
        <div class="text-center pt-3">
            <h2>${display.word?display.word:"sorry"}</h2>
            <h3> meaning/pronounciation</h3>
            <p> ${display.meaning?display.meaning:"sorry"}/${display.pronunciation}</p>
        </div>
        <div class="flex justify-between  pt-7 p-5 ">
            <button onclick="showmodal(${display.id})" class="w-10 pr-4 h-7 bg-slate-200">
            <i class= " pt-2 pl-2 fa-solid fa-circle-info"></i>
            </button>
            <button class="w-10 pr-4 h-7  bg-slate-200">
            <i class=" pt-2 pl-2 fa-solid fa-volume-high"></i>
            </button>
        </div>
    </div>

`
lessoncontainer.appendChild(divbtn)
    }


}



const displaybutton=(lessons)=>{
    const getelement=document.getElementById("buttoncontainer")
    getelement.innerHTML=" ";

    for(let lesson of lessons){

        const div=document.createElement("div")
        div.innerHTML=` <button id="activeclassbtn-${lesson.level_no}" onclick="loadbutton(${lesson.level_no})"
         class="border-2 hover:text-white hover:bg-indigo-500  mx-auto border-indigo-500 text-indigo-500 w-30 h-7 remuveactive ">
        <i class="fa-brands fa-leanpub"></i>lesson - ${lesson.level_no}</button>
`;

    

        getelement.appendChild(div)


    }
    
}
buttonshow()