import React, { useEffect, useState } from 'react'

import{getBooking} from "../../Redux/ActionCreator/BookingActionCreator"
import { useDispatch, useSelector } from 'react-redux'

export default function Bookings() {
  let [data, setData]= useState([])

  let BookingStateData = useSelector(state => state.BookingStateData)
  let dispatch = useDispatch()
}