fetch(`https://www.cheapshark.com/api/1.0/deals?storeID=1&upperPrice=15`)
    .then((response) => response.json())
    .then((data) => {
        console.log(data)
        for (let index = 0; index < data.length; index++) {
            document.getElementById("gameList").innerHTML+=`
            <div class="col-6  md:col-4  lg:col-3 my-3">
                <section class="card" style="max-width: 320px">
                    <img src="${data[index].thumb}" class="card-img-top" alt="...">
                    <div class="card-body">
                        <h4 class="card-title game-title">${data[index].title}</h4>
                        <p class="card-text">Rating:${data[index].dealRating} <br>
                            Price: <s>${data[index].normalPrice}$</s> 
                            <span class="badge theme-primary">${data[index].salePrice}$</span>
                        </p>

                        <a href="./detail.html?id=${data[index].gameID}" class="btn-solid theme-primary">See Detail</a>
                    </div>
                </section>
            </div>
            `
        }
    })
    .catch(error => console.error("Lỗi", error))

// for (let index = 0; data.length; index++) {
//     document.getElementById(`gameList`).innerHTML += `
//             <div class="col-6  md:col-4  lg:col-3">
//                 <section class="card" style="max-width: 320px">
//                     <img src="..." class="card-img-top" alt="...">
//                     <div class="card-body">
//                         <h4 class="card-title">Tên</h4>
//                         <p class="card-text">Điểm <br>
//                             Giá
//                         </p>

//                         <a href="#" class="btn-solid theme-primary">xem chi tiet</a>
//                     </div>
//                 </section>
//             </div>
//             `}