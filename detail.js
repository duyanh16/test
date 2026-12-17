const param = new URLSearchParams(window.location.search)
const id = param.get("id")

fetch(`https://www.cheapshark.com/api/1.0/games?id=${id}`)
    .then((response) => response.json())
    .then((data) => {
        console.log(data)

        document.getElementById("bgImg").style.background = `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)),
        url("${data.info.thumb}")`
        document.getElementById("bgImg").style.height = "70vh"
        document.getElementById("bgImg").style.color = "white"
        document.getElementById("bgImg").style.backgroundSize = "cover"

        document.getElementById("name").innerHTML = data.info.title


        // Sắp xếp giá tăng dần
        const deals = data.deals.sort((a, b) => Number(a.price) - Number(b.price));
        console.log(deals)

        
        fetch("https://www.cheapshark.com/api/1.0/stores")
            .then(response => response.json())
            .then(stores => {

                const storeDeals = document.getElementById("storeDeals");

                deals.forEach(deal => {
                    const store = stores.find(item => item.storeID === deal.storeID);
                    if (!store) return;
                    const logo = store.images?.logo? "https://www.cheapshark.com" + store.images.logo: "";

                    storeDeals.innerHTML += `
                        <div class="md:col-6 lg:col-4 mb-3">
                            <div class="card h-100 shadow-sm">
                                <div class="card-body">
                                    <div class="d-flex align-items-center mb-3">
                                        ${logo ? `
                                            <img src="${logo}" style="width:45px;height:45px; object-fit:contain;margin ` : ""}
                                        <h5 class="mb-0">${store.storeName}</h5>
                                    </div>
                                    <p>Giá gốc: <del>$${deal.retailPrice}</del></p>
                                    <h4 class="text-success"> $${deal.price}</h4>
                                    <span class="badge bg-danger"> -${Number(deal.savings).toFixed(0)}%</span>
                                    <a href="https://www.cheapshark.com/redirect?dealID=${deal.dealID}" target="_blank" rel="noopener noreferrer" class="btn btn-primary w-100 mt-3"> Mua game</a>
                                </div>
                            </div>
                        </div>
                    `;
                });
            })
            .catch(error => console.error("Lỗi lấy store:", error));


    })
    .catch(error => console.error("Lỗi", error))

