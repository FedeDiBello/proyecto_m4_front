import UserOrders from "@/components/UserOrders"
import UserProfile from "@/components/UserProfile"

const DashboardPage = () => {
  return (
    <div>
     <UserProfile />
      <UserOrders />
    </div>
  )
}

export default DashboardPage