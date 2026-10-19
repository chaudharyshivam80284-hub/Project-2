import React from 'react'
import Breadcrum from '../Components/Breadcrum'
import Feature from '../Components/Feature'
import Stats from '../Components/Stats'
import Banner from '../Components/Banner'

export default function FeaturePage() {
  return (
        <>
            <Breadcrum title="Feature" />
            <Feature/>
            <Stats/>
            <Banner/>

        </>
  )
}
