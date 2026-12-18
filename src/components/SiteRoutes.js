import { Route, Routes } from "react-router-dom"
import Homepage from "./Homepage"
import Login from "./Login"
import Register from "./Register"
import SearchUser from "./SearchUser"
import LIstofMembers from "./LIstofMembers"
import ManageCategory from "./ManageCategory"
import ChangePassword from "./ChangePassword"
import ManageProduct from "./ManageProduct"
import ShowCategory from "./ShowCategory"
import ShowProducts from "./ShowProducts"
import ProductDetails from "./ProductDetails"
import ShowCart from "./ShowCart"
import Checkout from "./Checkout"
import OrderSummary from "./OrderSummary"
import AdminHome from "./AdminHome"
import ViewOrders from "./ViewOrders"
import OrderItems from "./OrderItems"
import UpdateStatus from "./UpdateStatus"
import ViewUserOrders from "./ViewUserOrders"
import SearchResults from "./SearchResults"
import ContactUs from "./ContactUs"
import ManageSubCategory from "./ManageSubCategory"
import ExternalMembers from "./ExternalMembers"
import DummyProducts from "./DummyProducts"
import DummyMembers from "./DummyMembers"
import FetchWeather from "./FetchWeather"
import ResetPassword from "./ResetPassword"
import ForgotPassword from "./ForgotPassword"
import MyCookies from "./MyCookies"
import ShowSubCategory from "./ShowSubCategory"
import AccountActivation from "./AccountActivation"
import CreateAdmin from "./CreateAdmin"
import ToDoApp from "./ToDoAPP"
import HotelTest from "./HotelTest"
import About from "./About"
import TermsAndConditions from "./TermsAndConditions"
import PrivacyPolicy from "./PrivacyPolicy"
import RecentActivation from "./RecentActivation"

function SiteRoutes()
{
    return(
        <>
         <Routes>
              <Route path="/" element={<Homepage/>}/>
              <Route path="/homepage" element={<Homepage/>}/>
              <Route path="/register" element={<Register/>}/>
              <Route path="/login" element={<Login/>}/>
              <Route path="/searchuser" element={<SearchUser/>}/>
              <Route path="/listofmembers" element={<LIstofMembers/>}/>
              <Route path="/managecategory" element={<ManageCategory/>}/>
              <Route path="/manageproduct" element={<ManageProduct/>}/>
              <Route path="/changepassword" element={<ChangePassword/>}/>
              <Route path="/categories" element={<ShowCategory/>}/>
              <Route path="/products" element={<ShowProducts/>}/>
              <Route path="/details" element={<ProductDetails/>}/>
              <Route path="/showcart" element={<ShowCart/>}/>
              <Route path="/checkout" element={<Checkout/>}/>
              <Route path="/ordersummary" element={<OrderSummary/>}/>
              <Route path="/adminhome" element={<AdminHome/>}/>
              <Route path="/vieworders" element={<ViewOrders/>}/>
              <Route path="/orderitems" element={<OrderItems/>}/>
              <Route path="/updatestatus" element={<UpdateStatus/>}/>
              <Route path="/orderhistory" element={<ViewUserOrders/>}/>
              <Route path="/searchresults" element={<SearchResults/>}/>
              <Route path="/contactus" element={<ContactUs/>}/>
              <Route path="/managesubcategory" element={<ManageSubCategory/>}/>
              <Route path="/externalmembers" element={<ExternalMembers/>}/>
              <Route path="/dummyproducts" element={<DummyProducts/>}/>
              <Route path="/dummymembers" element={<DummyMembers/>}/>
              <Route path="/fetchweather" element={<FetchWeather/>}/>
              <Route path="/resetpassword" element={<ResetPassword/>}/>
              <Route path="/forgotpassword" element={<ForgotPassword/>}/>
              <Route path="/mycookies" element={<MyCookies/>}/>
              <Route path="/subcategory" element={<ShowSubCategory/>}/>
              <Route path="/activateaccount" element={<AccountActivation/>}/>
              <Route path="/createadmin" element={<CreateAdmin/>}/>
              <Route path="/todoapp" element={<ToDoApp/>}/>
              <Route path="/hoteltest" element={<HotelTest/>}/>
              <Route path="/about" element={<About/>}/>
              <Route path="/termsandconditions" element={<TermsAndConditions/>}/>
              <Route path="/privacypolicy" element={<PrivacyPolicy/>}/>
              <Route path="/resend-activation" element={<RecentActivation/>}/>
        </Routes>
        </>
    )
}
export default SiteRoutes