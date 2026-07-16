// ==========================
// TOGGLE SERVICE
// ==========================

function toggleService(id, button){

    const semuaDetail = document.querySelectorAll(".service-detail");
    const semuaButton = document.querySelectorAll(".service-btn");

    const target = document.getElementById(id);

    if(target.style.display === "block"){

        target.style.display = "none";
        button.innerHTML = "Lihat Layanan ↓";

    }else{

        semuaDetail.forEach(function(item){
            item.style.display = "none";
        });

        semuaButton.forEach(function(btn){
            btn.innerHTML = "Lihat Layanan ↓";
        });

        target.style.display = "block";
        button.innerHTML = "Tutup Layanan ↑";

    }

}
// =============================
// Toggle Layanan
// =============================

function toggleService(id){

    const detail = document.getElementById(id);

    if(detail.style.display === "block"){

        detail.style.display = "none";

    }else{

        detail.style.display = "block";

    }

}