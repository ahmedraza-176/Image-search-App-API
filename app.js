const accesskey="ZjmMqMXD7oF33LOO90RvgQTMMh9K7Trqqno_1hwFhFI";
const searchform=document.querySelector("form");
const searchinput=document.querySelector(".search-input");
const imageContanier=document.querySelector(".image-contanier");
const loadmorebtn=document.querySelector(".load-more-btn");

let page=1;

// adding event listener to search form

searchform.addEventListener("submit",(e)=>{
    e.preventDefault();
const inputtext=searchinput.value.trim();
if(inputtext!==""){
    page=1;
    fetchimages(inputtext ,page );
}else{
    imageContanier.innerHTML=`<h2>Please enter a search query.</h2`

    if(loadmorebtn.style.display==="block"){
        loadmorebtn.style.display==="none"

    };

}


    console.log(searchinput.value);
    
  
    

});

// adding event listener to loading btn
loadmorebtn.addEventListener("click",()=>{
    fetchimages(searchinput.value.trim(), ++page)
})
// function to fetch iamges using unplash API
const fetchimages = async (query,pageNo) => {


    try{
        
       
 if(pageNo ===1){
       imageContanier.innerHTML='<h2>fetching data...</h2>';


 }
  
 

    const url = `https://api.unsplash.com/search/photos?page=${pageNo}&query=${query}&per_page=28&client_id=${accesskey}`;


    const response = await fetch(url);
    const data = await response.json();
     
        if (pageNo === 1) {
            imageContanier.innerHTML = '';
        }



    if(data.results.length >0){
         data.results.forEach(photo => {
    // create image div
    const imageElement = document.createElement("div");
imageElement.classList.add('image-div');

    imageElement.innerHTML = `
        <img src="${photo.urls.regular}" />
    `;
    // create overlay
    const overlayElement=document.createElement('div'); 
    overlayElement.classList.add('overlay');
    // create overlaytext

    const overlaytext=document.createElement("h3");
    overlaytext.innerHTML=`${photo.alt_description}`;



    overlayElement.appendChild(overlaytext);
    imageElement.appendChild(overlayElement);

   imageContanier.appendChild(imageElement);


});


if(data.total_pages ===pageNo){
    loadmorebtn.style.display="none";
}else{
    loadmorebtn.style.display="block";
}


    }else{
      imageContanier.innerHTML = `<h2>No Image found</h2>`;
         if(loadmorebtn.style.display==="block"){
        loadmorebtn.style.display="none"

    };


    }
}catch(error){
      imageContanier.innerHTML = `<h2>Failed Fetch images . please try again later.</h2>`;
}
  


    
};


