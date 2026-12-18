import { useEffect, useState } from "react"

function HotelTest() {
    const [days,setdays] = useState()
    const [rtype,setrtype] = useState()
    const [fac1,setfac1] = useState(false)
    const [fac2,setfac2] = useState(false)
    const [fac3,setfac3] = useState(false)
    const [fac4,setfac4] = useState(false)
    const [co,setco] = useState()
    const [tcost,settcost] = useState()
    const [dis,setdis] = useState()
    const [rcost,setrcost] = useState()
    const [stax,setstax] = useState()
    const [fbill,setfbill] = useState()
    function calcbill(e)
    {
        e.preventDefault()

        let bprice=0
        if(rtype=="d")
        {
            bprice=1500
        }
        else if(rtype=="s")
        {
            bprice=2500
        }
        else if(rtype=="r")
        {
            bprice=3500
        }

        let factot=0
        if(fac1==true)
        {
            factot+=800
        }
        if(fac2==true)
        {
            factot+=200
        }
        if(fac3==true)
        {
            factot+=100
        }
        if(fac4==true)
        {
            factot+=1000
        }
        settcost(days*(parseInt(factot)+parseInt(bprice)))
    }

    useEffect(()=>
    {
        if(co=="India")
        {
            setdis((10*tcost)/100)
        }   
        else if(co=="Pakistan")
        {
             setdis((8*tcost)/100)
        }
        else if(co=="USA")
        {
             setdis((8*tcost)/100)
        }
        else if(co=="Australia")
        {
            setdis((4*tcost)/100)
        }
        else
        {
            setdis(0)
        }
    },[tcost])

    useEffect(()=>
    {
        setrcost(tcost-dis)
    },[dis])

    useEffect(()=>
    {
        setstax((rcost*12.3)/100)
    },[rcost])

    useEffect(()=>
    {
        setfbill(rcost+stax)
    },[stax,rcost])

    return (
        <>
            <form name="form1" onSubmit={calcbill}>
                <font face="arial">
                    <table width="635" height="319" border="0" align="center">
                        <tbody><tr>
                            <td height="53" colspan="2" align="center"><h2>HOTEL RESERVATION Test</h2></td>
                        </tr>
                            <tr>
                                <td width="292"><strong>Number of days</strong></td>
                                <td width="486">
                                    <input type="text" name="days" onChange={(e)=>setdays(e.target.value)} />
                                </td>
                            </tr>
                            <tr>
                                <td><strong>Room Type</strong></td>
                                <td>
                                    <label>
                                        <input type="radio" name="type" value="d"  onChange={(e)=>setrtype(e.target.value)}/>
                                        Deluxe</label>
                                    <label>
                                        <input type="radio" name="type" value="s"  onChange={(e)=>setrtype(e.target.value)}/>
                                        Supreme</label>
                                    <label>
                                        <input type="radio" name="type" value="r"  onChange={(e)=>setrtype(e.target.value)}/>
                                        Royal</label>
                                </td>
                            </tr>
                            <tr>
                                <td><strong>Facilities Availed</strong></td>
                                <td>
                                    <input type="checkbox" name="taxi" onChange={(e)=>setfac1(e.target.checked)}/>
                                    Taxi
                                    <input type="checkbox" name="laundry" onChange={(e)=>setfac2(e.target.checked)}/>
                                    Laundry
                                    <input type="checkbox" name="internet" onChange={(e)=>setfac3(e.target.checked)}/>
                                    Internet
                                    <input type="checkbox" name="spa" onChange={(e)=>setfac4(e.target.checked)}/>
                                    Spa</td>
                            </tr>
                            <tr>
                                <td><strong>Country</strong></td>
                                <td>
                                    <select name="country" onChange={(e)=>setco(e.target.value)}>
                                        <option>Choose Country</option>
                                        <option>India</option>
                                        <option>Pakistan</option>
                                        <option>USA</option>
                                        <option>Australia</option>
                                    </select>
                                </td>
                            </tr>

                            <tr>
                                <td></td>
                                <td>
                                    <input type="submit" name="s1" value="Generate Bill" />
                                </td>
                            </tr>
                            <tr>
                                <td></td>
                                <td></td>
                            </tr>
                        </tbody></table><br/>
                        Total Cost for {days} days is : {tcost}<br/>
                        Discount given for citizen of India is : {dis}<br/>
                        Remaining Amount is : {rcost}<br/>
                        Service Tax (12.3%) is : {stax}<br/>
                        Net Payable Amount is : {fbill}<br/>
                </font>
            </form>

        </>
    )
}
export default HotelTest