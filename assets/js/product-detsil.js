// PRODUCT DATA (can later come from API / JSON)
const products = {
    1: {
        name: "Free Size Latex Examination Glove",
        image: "assets/images/Products-img/Gloves/free-size-latex-surgical-glove-500x500.webp",
        desc: "High quality free size latex gloves suitable for medical use.",
        specs: {
            "Item- Material": "Latex",
            // "Glove Length" :	"Mid forearm",
            "Item Type": "Powdered",
            "Category": "Sterile",
            "Color": "White",
            "Pattern": "Plain",
            "Size": "Free Size",
            " Usage/Application": "Safety",
            // "Thickness"	: "11 mm"

        }
    },

    2: {
        name: "Blue Nitrile Examination Gloves",
        image: "assets/images/Products-img/Gloves/blue-latex-sterile-gloves-500x500 (1).webp",
        desc: "Powder free blue nitrile gloves with excellent grip.",
        specs: {
            "Item- Material": "	Nitrile",
            "Glove Length": "Mid forearm",
            "Item Type": "Powder Free",
            "Category": "Non Sterile",
            "Color": "	Blue",
            "Pattern": "Plain",
            "Size": "Free Size",
            " Usage/Application": "	Safety",
            // "Thickness"	: "11 mm"

        }
    },


    3: {
        name: "Latex Examination Gloves",
        image: "assets/images/Products-img/Gloves/1-500x500.jpg",
        desc: "Premium latex gloves for hospitals and clinics.",
        specs: {
            "Item- Material": "Latex",
            // "Glove Length" :	"Mid forearm",
            "Item Type": "Powdered",
            // "Category":	"Sterile",
            "Color": "White",
            // "Pattern" : "Plain",
            "Size": "	all sizes",
            "Item Weight": "100 pcs",
            "Packaging Type": "	Box",
            "Box Contain": " 50 Pair"
            // " Usage/Application": "Safety",
            // "Thickness"	: "11 mm"

        }
    },

    4: {
        name: "Latex Examination Gloves",
        image: "assets/images/Products-img/Gloves/2-500x500.webp",
        desc: "Premium latex gloves for hospitals and clinics.",
        specs: {
            "Item- Material": "Latex",
            "Brand": "glomax",
            "Item Type": "Powdered",
            // "Category": "Sterile",
            "Color": "White",
            // "Pattern": "Plain",
            // "Size": "Free Size",
            // "Color": "White",
            // " Usage/Application": "Safety",
            // "Thickness": "11 mm"

        }
    },

    5: {
        name: "White Latex Gloves",
        image: "assets/images/Products-img/Gloves/4-500x500.webp",
        desc: "White Latex Gloves",
        specs: {
            "Item- Material": "Latex",
            "Glove Length": "Mid forearm",
            "Item Type": "Powdered",
            // "Category": "Sterile",
            "Color": "White",
            "Pattern": "Plain",
            "Size": "Free Size",
            " Usage/Application": "Safety",
            "Thickness": "9 mm"

        }
    },
    6: {
        name: "Powdered Latex Examination Gloves",
        image: "assets/images/Products-img/Gloves/8-1--500x500.webp",
        desc: "Powdered Latex Examination Glovesremium latex gloves for hospitals and clinics.",
        specs: {
            "Item- Material": "Latex",
            // "Glove Length": "Mid forearm",
            "Item Type": "Powdered",
            // "Category": "Sterile",
            "Color": "White",
            // "Pattern": "Plain",
            "Size": "All Sizes",
            // " Usage/Application": "Safety",
            // "Thickness": "11 mm",
             "Packaging Type": "	Box",
            "Box Contain": " 50 Pair"

        }
    },
    7: {
        name: " Disposable Medical Latex Gloves",
        image: "assets/images/Products-img/Gloves/disposable-medical-latex-gloves-500x500.webp",
        desc: "Premium latex gloves for hospitals and clinics.",
        specs: {
            "Item- Material": "Latex",
            "Glove Length": "Mid forearm",
            "Item Type": "Powdered",
            "Category": "Sterile",
            "Color": "White",
            "Pattern": "Plain",
            "Size": "Free Size",
            " Usage/Application": "Safety",
            "Thickness": "10 mm"

        }
    },
    8: {
        name: "Disposable Latex examination Gloves",
        image: "assets/images/Products-img/Gloves/disposable-sterile-latex-gloves-500x500.webp",
        desc: "Premium latex gloves for hospitals and clinics.",
        specs: {
            "Item- Material": "Latex",
            "Glove Length": "	Elbow length",
            "Item Type": "Powdered",
            "Category": "Sterile",
            "Color": "White",
            "Pattern": "Plain",
            "Size": "Free Size",
            " Usage/Application": "Safety",
            // "Thickness": "11 mm"

        }
    },
    9: {
        name: "Powdered Latex examination Gloves",
        image: "assets/images/Products-img/Gloves/powdered-latex-surgical-gloves-500x500 (1).webp",
        desc: "Premium latex gloves for hospitals and clinics.",
        specs: {
            "Item- Material": "Latex",
            "Glove Length": "Mid forearm",
            "Item Type": "Powdered",
            "Category": "Sterile",
            "Color": "White",
            "Size": "Free Size",
            " Usage/Application": "Safety",
            "Pattern": "Plain",
            // "Thickness": "11 mm"

        }
    },
    10: {
        name: "Safety Latex Gloves",
        image: "assets/images/Products-img/Gloves/safety-latex-gloves-500x500.webp",
        desc: "Premium latex gloves for hospitals and clinics.",
        specs: {
            "Item- Material": "Latex",
            "Glove Length": "Mid forearm",
            "Item Type": "Powdered",
            "Category": "Non Sterile",
            "Color": "White",
            // "Pattern": "Plain",
            "Size": "Free Size",
            " Usage/Application": "Safety",
            "Thickness": "11 mm"

        }
    },
    11: {
        name: "White Latex Gloves",
        image: "assets/images/Products-img/Gloves/white-latex-surgical-gloves-500x500.webp",
        desc: "Premium latex gloves for hospitals and clinics.",
        specs: {
            "Item- Material": "Latex",
            "Glove Length": "Mid forearm",
            "Item Type": "Powdered",
            "Category": "Sterile",
            "Color": "White",
            "Pattern": "Plain",
            "Size": "Free Size",
            " Usage/Application": "Safety",
            "Thickness": "11 mm"

        }
    },
    12: {
        name: "Nitrile Hand Gloves",
        image: "assets/images/Products-img/Gloves/nitrile gloves/5-500x500.webp",
        // desc: "Premium latex gloves for hospitals and clinics.",
        specs: {
            "Brand" : "	glomax",
            "Item- Material": "Nitrile",
            // "Glove Length": "Mid forearm",
            "Item Type": "Powder Free",
            // "Category": "Non Sterile",
            "Color": "Blue",
            // "Pattern": "Plain",
            "Size": "All Sizes",
            // " Usage/Application": "	Examination",
            // "Thickness": "11 mm"
            "Item Weight": "100 pcs",
            

        }
    },
    13: {
        name: "Examination nritile Gloves ",
        image: "assets/images/Products-img/Gloves/nitrile gloves/6-500x500 (1).webp",
        // desc: "Premium latex gloves for hospitals and clinics.",
        specs: {
            "Item- Material": "Nitrile",
            // "Glove Length": "Mid forearm",
            "Item Type": "	Powder Free",
            // "Category": "Sterile",
            "Color": "Blue",
            // "Pattern": "Plain",
            "Size": "Free Size",
            // " Usage/Application": "Safety",
            // "Thickness": "11 mm",
             "Item Weight": "100 pcs",
            "Packaging Type": "	Box",
            

        }
    },
    14: {
        name: "Nitrile examination Hand Gloves ",
        image: "assets/images/Products-img/Gloves/nitrile gloves/6-500x500.webp",
        desc: "Premium latex gloves for hospitals and clinics.",
        specs: {
            "Item- Material": "	Nitrile",
            // "Glove Length": "Mid forearm",
            "Item Type": "	Powder Free",
            // "Category": "Sterile",
          "Color": "Blue",
            // "Pattern": "Plain",
            "Size": "All Size",
            // " Usage/Application": "Safety",
            // "Thickness": "11 mm"

        }
    },
    15: {
        name: "Blue Disposable Nitrile Gloves",
        image: "assets/images/Products-img/Gloves/nitrile gloves/blue-disposable-nitrile-gloves-500x500.webp",
        desc: "Premium latex gloves for hospitals and clinics.",
        specs: {
            "Item- Material": "	Nitrile",
            "Glove Length": "Mid forearm",
            "Item Type": "Powdered",
            "Coating" :"	Half Dipped",
            "Category": "Sterile",
            "Color": "	Blue",
            "Pattern": "Plain",
            "Size": "Free Size",
            " Usage/Application": "Safety",
            "Thickness": "10 mm"

        }
    },
    16: {
        name: "Examination Gloves ",
        image: "assets/images/Products-img/Gloves/nitrile gloves/examination-surgical-gloves-500x500.webp",
        desc: "Premium latex gloves for hospitals and clinics.",
        specs: {
            "Item- Material": "	Nitrile",
            "Glove Length": "Mid forearm",
            "Item Type": "Powder Free",
            "Category": "	Non Sterile",
            "Color": "Blue",
            "Pattern": "Plain",
            "Size": "Free Size",
            " Usage/Application": "Examination",
            // "Thickness": "11 mm"

        }
    },
    17: {
        name: " Domestic Hand Gloves",
        image: "assets/images/Products-img/Gloves/domestic-gloves/2-500x500.webp",
        desc: "Premium latex gloves for hospitals and clinics.",
        specs: {
            "Item- Material": "Latex",
            "Glove Length": "Mid forearm",
            "Item Type": "Powdered",
            "Category": "Sterile",
            "Color": "White",
            "Pattern": "Plain",
            "Size": "Free Size",
            "Color": "White",
            " Usage/Application": "Safety",
            "Thickness": "11 mm"

        }
    },
    18: {
        name: "Domestic Hand Gloves ",
        image: "assets/images/Products-img/Gloves/domestic-gloves/5-500x500.webp",
        desc: "Premium latex gloves for hospitals and clinics.",
        specs: {
            "Item- Material": "Latex",
            "Glove Length": "Mid forearm",
            "Item Type": "Powdered",
            "Category": "Sterile",
            "Color": "White",
            "Pattern": "Plain",
            "Size": "Free Size",
            "Color": "White",
            " Usage/Application": "Safety",
            "Thickness": "11 mm"

        }
    },
    19: {
        name: "Protective Coverall - Seam sealed ",
        image: "assets/images/Products-img/Gowns/634e4e2fa495af12176841b4-gspcare-gp-disposable-protective.jpg",
        desc: "Premium latex gloves for hospitals and clinics.",
        specs: {
            "Item- Material": "Latex",
            "Glove Length": "Mid forearm",
            "Item Type": "Powdered",
            "Category": "Sterile",
            "Color": "White",
            "Pattern": "Plain",
            "Size": "Free Size",
            "Color": "White",
            " Usage/Application": "Safety",
            "Thickness": "11 mm"

        }
    },
    20: {
        name: " Reinforced Surgical Gown",
        image: "assets/images/Products-img/Gowns/71O2thgV6iL._AC_UY1100_.jpg",
        desc: "Premium latex gloves for hospitals and clinics.",
        specs: {
            "Item- Material": "Latex",
            "Glove Length": "Mid forearm",
            "Item Type": "Powdered",
            "Category": "Sterile",
            "Color": "White",
            "Pattern": "Plain",
            "Size": "Free Size",
            "Color": "White",
            " Usage/Application": "Safety",
            "Thickness": "11 mm"

        }
    },
    21: {
        name: "PP Disposable Surgical/ Isolation Gown ",
        image: "assets/images/Products-img/Gowns/Laminated-Isolation-Gown.png.webp",
        desc: "Premium latex gloves for hospitals and clinics.",
        specs: {
            "Item- Material": "Latex",
            "Glove Length": "Mid forearm",
            "Item Type": "Powdered",
            "Category": "Sterile",
            "Color": "White",
            "Pattern": "Plain",
            "Size": "Free Size",
            "Color": "White",
            " Usage/Application": "Safety",
            "Thickness": "11 mm"

        }
    },
    22: {
        name: "SMS Disposable Surgical Gown ",
        image: "assets/images/Products-img/Gowns/Surgical-Gown.jpg",
        desc: "Premium latex gloves for hospitals and clinics.",
        specs: {
            "Item- Material": "Latex",
            "Glove Length": "Mid forearm",
            "Item Type": "Powdered",
            "Category": "Sterile",
            "Color": "White",
            "Pattern": "Plain",
            "Size": "Free Size",
            "Color": "White",
            " Usage/Application": "Safety",
            "Thickness": "11 mm"

        }
    },

    23: {
        name: "Disposable Wraparound Gown ",
        image: "assets/images/Products-img/Gowns/WRAP-ROUND-SURGEON-GOWN-02C.jpg",
        desc: "Premium latex gloves for hospitals and clinics.",
        specs: {
            "Item- Material": "Latex",
            "Glove Length": "Mid forearm",
            "Item Type": "Powdered",
            "Category": "Sterile",
            "Color": "White",
            "Pattern": "Plain",
            "Size": "Free Size",
            " Usage/Application": "Application   Safety",
            "Thickness": "11 mm"
        }
    },
    24: {
        name: " Disposable Pant Shirt",
        image: "assets/images/Products-img/Gowns/images (1).jfif",
        desc: "Premium latex gloves for hospitals and clinics.",
        specs: {
            "Item- Material": "Latex",
            "Glove Length": "Mid forearm",
            "Item Type": "Powdered",
            "Category": "Sterile",
            "Color": "White",
            "Pattern": "Plain",
            "Size": "Free Size",
            " Usage/Application": "Application   Safety",
            "Thickness": "11 mm"
        }
    },
    25: {
        name: "Star Delivery Kit ",
        image: "assets/images/Products-img/kits/disposable-delivery-kit.jpg",
        desc: "Premium latex gloves for hospitals and clinics.",
        specs: {
            "Item- Material": "Latex",
            "Glove Length": "Mid forearm",
            "Item Type": "Powdered",
            "Category": "Sterile",
            "Color": "White",
            "Pattern": "Plain",
            "Size": "Free Size",
            " Usage/Application": "Application   Safety",
            "Thickness": "11 mm"
        }
    },
    26: {
        name: "Star PPE Kit ",
        image: "assets/images/Products-img/kits/star-ppe-kit-series-6.jpeg",
        desc: "Premium latex gloves for hospitals and clinics.",
        specs: {
            "Item- Material": "Latex",
            "Glove Length": "Mid forearm",
            "Item Type": "Powdered",
            "Category": "Sterile",
            "Color": "White",
            "Pattern": "Plain",
            "Size": "Free Size",
            " Usage/Application": "Application   Safety",
            "Thickness": "11 mm"
        }
    },
    27: {
        name: " Star HIV Kit",
        image: "assets/images/Products-img/kits/download.jfif",
        desc: "Premium latex gloves for hospitals and clinics.",
        specs: {
            "Item- Material": "Latex",
            "Glove Length": "Mid forearm",
            "Item Type": "Powdered",
            "Category": "Sterile",
            "Color": "White",
            "Pattern": "Plain",
            "Size": "Free Size",
            " Usage/Application": "Application   Safety",
            "Thickness": "11 mm"
        }
    },
    28: {
        name: " 3 PLY Surgical Mask",
        image: "assets/images/Products-img/masks/61GL9PjUwpS._AC_UY1100_.jpg",
        desc: "Premium latex gloves for hospitals and clinics.",
        specs: {
            "Item- Material": "Latex",
            "Glove Length": "Mid forearm",
            "Item Type": "Powdered",
            "Category": "Sterile",
            "Color": "White",
            "Pattern": "Plain",
            "Size": "Free Size",
            " Usage/Application": "Application   Safety",
            "Thickness": "11 mm"
        }
    },
    29: {
        name: " Advanced Series 2510",
        image: "assets/images/Products-img/masks/kn95-white-mask-getty-images-1298404641-8-col-516903.webp",
        desc: "Premium latex gloves for hospitals and clinics.",
        specs: {
            "Item- Material": "Latex",
            "Glove Length": "Mid forearm",
            "Item Type": "Powdered",
            "Category": "Sterile",
            "Color": "White",
            "Pattern": "Plain",
            "Size": "Free Size",
            " Usage/Application": "Application   Safety",
            "Thickness": "11 mm"
        }
    },
    30: {
        name: "Shoe leggings ",
        image: "assets/images/Products-img/other-products/leggings-disposable-shoe-cover.jpg",
        desc: "Premium latex gloves for hospitals and clinics.",
        specs: {
            "Item- Material": "Latex",
            "Glove Length": "Mid forearm",
            "Item Type": "Powdered",
            "Category": "Sterile",
            "Color": "White",
            "Pattern": "Plain",
            "Size": "Free Size",
            " Usage/Application": "Application   Safety",
            "Thickness": "11 mm"
        }
    },
    31: {
        name: "Shoe Cover- Ankle Length ",
        image: "assets/images/Products-img/other-products/IMG002_1024x.jpg",
        desc: "Premium latex gloves for hospitals and clinics.",
        specs: {
            "Item- Material": "Latex",
            "Glove Length": "Mid forearm",
            "Item Type": "Powdered",
            "Category": "Sterile",
            "Color": "White",
            "Pattern": "Plain",
            "Size": "Free Size",
            " Usage/Application": "Application   Safety",
            "Thickness": "11 mm"
        }
    },
    32: {
        name: " Hand Sleeve",
        image: "assets/images/Products-img/other-products/20-X-40-CM-Disposable-Non-Woven-Arm-Hand-Sleeves.jpg",
        desc: "Premium latex gloves for hospitals and clinics.",
        specs: {
            "Item- Material": "Latex",
            "Glove Length": "Mid forearm",
            "Item Type": "Powdered",
            "Category": "Sterile",
            "Color": "White",
            "Pattern": "Plain",
            "Size": "Free Size",
            " Usage/Application": "Application   Safety",
            "Thickness": "11 mm"
        }
    },
    33: {
        name: " Bio Mediacl Waste Collection Bag",
        image: "assets/images/Products-img/other-products/414GD88oELL._AC_UF1000,1000_QL80_.jpg",
        desc: "Premium latex gloves for hospitals and clinics.",
        specs: {
            "Item- Material": "Latex",
            "Glove Length": "Mid forearm",
            "Item Type": "Powdered",
            "Category": "Sterile",
            "Color": "White",
            "Pattern": "Plain",
            "Size": "Free Size",
            " Usage/Application": "Application   Safety",
            "Thickness": "11 mm"
        }
    },
    34: {
        name: "Disposable Non-Woven/ Plastic bedseet ",
        image: "assets/images/Products-img/other-products/41zdkJkvTSL._AC_UF894,1000_QL80_.jpg",
        desc: "Premium latex gloves for hospitals and clinics.",
        specs: {
            "Item- Material": "Latex",
            "Glove Length": "Mid forearm",
            "Item Type": "Powdered",
            "Category": "Sterile",
            "Color": "White",
            "Pattern": "Plain",
            "Size": "Free Size",
            " Usage/Application": "Application   Safety",
            "Thickness": "11 mm"
        }
    },
    35: {
        name: "Surgeon Cap ",
        image: "assets/images/Products-img/other-products/61E3b6jSw3L._AC_UF1000,1000_QL80_.jpg",
        desc: "Premium latex gloves for hospitals and clinics.",
        specs: {
            "Item- Material": "Latex",
            "Glove Length": "Mid forearm",
            "Item Type": "Powdered",
            "Category": "Sterile",
            "Color": "White",
            "Pattern": "Plain",
            "Size": "Free Size",
            " Usage/Application": "Application   Safety",
            "Thickness": "11 mm"
        }
    },
    36: {
        name: " Boufant Cap",
        image: "assets/images/Products-img/other-products/f5ZQMoIZLrN0e-xxlarge.webp",
        desc: "Premium latex gloves for hospitals and clinics.",
        specs: {
            "Item- Material": "Latex",
            "Glove Length": "Mid forearm",
            "Item Type": "Powdered",
            "Category": "Sterile",
            "Color": "White",
            "Pattern": "Plain",
            "Size": "Free Size",
            " Usage/Application": "Application   Safety",
            "Thickness": "11 mm"
        }
    },
    37: {
        name: "  Hood Cap",
        image: "assets/images/Products-img/other-products/Surgical-Hood-Cap. (1).webp",
        desc: "Premium latex gloves for hospitals and clinics.",
        specs: {
            "Item- Material": "Latex",
            "Glove Length": "Mid forearm",
            "Item Type": "Powdered",
            "Category": "Sterile",
            "Color": "White",
            "Pattern": "Plain",
            "Size": "Free Size",
            " Usage/Application": "Application   Safety",
            "Thickness": "11 mm"
        }
    },
    38: {
        name: " Face Shield",
        image: "assets/images/Products-img/other-products/faceshield-surginatal.com-006.webp",
        desc: "Premium latex gloves for hospitals and clinics.",
        specs: {
            "Item- Material": "Latex",
            "Glove Length": "Mid forearm",
            "Item Type": "Powdered",
            "Category": "Sterile",
            "Color": "White",
            "Pattern": "Plain",
            "Size": "Free Size",
            " Usage/Application": "Application   Safety",
            "Thickness": "11 mm"
        }
    },
    39: {
        name: "Plastic Apon ",
        image: "assets/images/Products-img/other-products/plastic-apron-disposable-500x500.webp",
        desc: "Premium latex gloves for hospitals and clinics.",
        specs: {
            "Item- Material": "Latex",
            "Glove Length": "Mid forearm",
            "Item Type": "Powdered",
            "Category": "Sterile",
            "Color": "White",
            "Pattern": "Plain",
            "Size": "Free Size",
            " Usage/Application": "Application   Safety",
            "Thickness": "11 mm"
        }
    },
    // 40: {
    //     name: "Latex Examination Gloves",
    //     image: "",
    //     desc: "Premium latex gloves for hospitals and clinics.",
    //     specs:  {
    //         "Item- Material": "Latex",
    //         "Glove Length" :    "Mid forearm",
    //         "Item Type" :   "Powdered",
    //         "Category": "Sterile",
    //         "Color" : "White",
    //         "Pattern" : "Plain",
    //         "Size": "Free Size",
    //         " Usage/Application": "Application   Safety",
    //         "Thickness" : "11 mm"
    //     }
    // },
    // 41: {
    //     name: "Latex Examination Gloves",
    //     image: "",
    //     desc: "Premium latex gloves for hospitals and clinics.",
    //     specs:  {
    //         "Item- Material": "Latex",
    //         "Glove Length" :    "Mid forearm",
    //         "Item Type" :   "Powdered",
    //         "Category": "Sterile",
    //         "Color" : "White",
    //         "Pattern" : "Plain",
    //         "Size": "Free Size",
    //         " Usage/Application": "Application   Safety",
    //         "Thickness" : "11 mm"
    //     }
    // },
    // 42: {
    //     name: "Latex Examination Gloves",
    //     image: "",
    //     desc: "Premium latex gloves for hospitals and clinics.",
    //     specs:  {
    //         "Item- Material": "Latex",
    //         "Glove Length" :    "Mid forearm",
    //         "Item Type" :   "Powdered",
    //         "Category": "Sterile",
    //         "Color" : "White",
    //         "Pattern" : "Plain",
    //         "Size": "Free Size",
    //         " Usage/Application": "Application   Safety",
    //         "Thickness" : "11 mm"
    //     }
    // },


};

// GET PRODUCT ID FROM URL
const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

// LOAD PRODUCT
const product = products[productId];

if (product) {
    document.getElementById("productName").innerText = product.name;
    document.getElementById("productDesc").innerText = product.desc;
    document.getElementById("productImage").src = product.image;

    const specsTable = document.getElementById("productSpecs");

    for (const key in product.specs) {
        const row = document.createElement("tr");
        row.innerHTML = ` <th style="width:40%">${key}</th>
    <td>${product.specs[key]}</td> `;
        specsTable.appendChild(row);
    }
} else {
    document.body.innerHTML = "<h2 class='text-center mt-5'>Product Not Found</h2>";
}


