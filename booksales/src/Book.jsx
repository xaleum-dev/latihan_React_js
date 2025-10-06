export default function Book() {
  return (
    <>
    {/* Product List */}
<section className="py-5 text-center container">
    <div className="row py-lg-5">
        <div className="col-lg-6 col-md-8 mx-auto">
            <h1 className="fw-light">Rekomendasi Buku</h1>
          
        </div>
    </div>
</section>
<div className="album py-5 bg-body-tertiary">
    <div className="container">
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">
            <div className="col">
                <div className="card shadow-sm align-items-center">
                    <img className="rounded-lg-3" src="https://www.kautsar.co.id/wp-content/uploads/2025/02/book_bani-umayyah.jpg" alt="" width="150" />
                    <div className="card-body">
                        <p className="card-text">This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.</p>
                        <div className="d-flex justify-content-between align-items-center">
                            <div className="btn-group"><button type="button" className="btn btn-sm btn-outline-secondary">View</button> <button type="button" className="btn btn-sm btn-outline-secondary">Edit</button></div>
                            <small className="text-body-secondary">9 mins</small>
                        </div>
                    </div>
                </div>
            </div>
            <div className="col">
                <div className="card shadow-sm align-items-center">
                    <img className="rounded-lg-3" src="https://www.kautsar.co.id/wp-content/uploads/2025/02/book_daulah-fathimiyah.jpg" alt="" width="150" />
                    <div className="card-body">
                        <p className="card-text">This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.</p>
                        <div className="d-flex justify-content-between align-items-center">
                            <div className="btn-group"><button type="button" className="btn btn-sm btn-outline-secondary">View</button> <button type="button" className="btn btn-sm btn-outline-secondary">Edit</button></div>
                            <small className="text-body-secondary">9 mins</small>
                        </div>
                    </div>
                </div>
            </div>
            <div className="col">
                <div className="card shadow-sm align-items-center">
                    <img className="rounded-lg-3" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWdQPe95eWFva1oklaiiKygenXnF--fcno9w&s" alt="" width="200" />
                    <div className="card-body">
                        <p className="card-text">This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.</p>
                        <div className="d-flex justify-content-between align-items-center">
                            <div className="btn-group"><button type="button" className="btn btn-sm btn-outline-secondary">View</button> <button type="button" className="btn btn-sm btn-outline-secondary">Edit</button></div>
                            <small className="text-body-secondary">9 mins</small>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

</>
  );
}
