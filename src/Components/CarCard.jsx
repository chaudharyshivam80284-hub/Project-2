import React from 'react'
import { Link } from 'react-router-dom'

export default function CarCard({ item }) {
    return (
        <div className="categories-item p-4">
            <div className="categories-item-inner">
                <div className="categories-img rounded-top">
                    <img src={`${import.meta.env.VITE_APP_IMAGE_SERVER}${item.pic[0]}`} className="img-fluid w-100 rounded-top" alt="" />
                </div>
                <div className="categories-content rounded-bottom p-4">
                    <h5>{item.name}</h5>
                    <div className="mb-4">
                        <h6 className="bg-white text-primary rounded-pill py-2 mb-0"><del>&#8377;{item.baseRentAmount}</del> &#8377;{item.finalRentAmount}/Day <small><sup>{item.discount}% Off</sup></small></h6>
                    </div>
                    <div className="row gy-2 gx-0 mb-4">
                        <div className="col-6 d-flex align-items-center">
                            <i className="fa fa-users text-dark"></i>
                            <span className="text-body text-start ms-1">{item.seatingCapacity} Seat</span>
                        </div>
                        <div className="col-6 d-flex align-items-center">
                            <i className="fa fa-car text-dark"></i>
                            <span className="text-body text-start ms-1">{item.drivingMode}</span>
                        </div>
                        <div className="col-6 d-flex align-items-center">
                            <i className="fa fa-gas-pump text-dark"></i>
                            <span className="text-body text-start ms-1">{item.type}</span>
                        </div>
                        <div className="col-6 d-flex align-items-center">
                            <i className="fa fa-car text-dark"></i>
                            <span className="text-body text-start ms-1">{item.registrationNumber}</span>
                        </div>
                    </div>
                    <div className='card  p-3 mb-3 text-center' style={{height:80}}>
                        {item.address?.address}
                    </div>
                    <Link to={`/car/${item.id}`} className="btn btn-primary rounded-pill d-flex justify-content-center py-3">Book Now</Link>
                </div>
            </div>
        </div>
    )
}