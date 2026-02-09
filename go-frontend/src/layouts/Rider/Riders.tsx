import {Button} from "../../components/Button";
import { StatCard } from "../../components/StatCard";
import { Dropdown } from "../../components/Dropdown";
import { Icon } from "@iconify/react";
import {AllRiders} from "./components/AllRiders";
import SearchBar from "../../components/Searchbar";

const cardStyle = "rounded-md p-4 bg-white";
function Riders() {

  const options1 = ["All Status", "Status 1", "Status 2", "Status 3", "Status 4"];
  const options2 = ["All Categories", "Category 1", "Category 2", "Category 3", "Category 4"];
  const options3 = ["All Ratings", "Rating 1", "Rating 2", "Rating 3", "Rating 4"];
  return (
    <div>
      <SubHeader/>
      {/* Main */}
      <div className="p-4 px-8 flex flex-col gap-6">
        <div className="flex gap-4 justify-between flex-wrap">
          <StatCard title="Total Riders" color="#3B82F6" icon="fa7-solid:motorcycle" quantity="240" percentage={25} comment="From last month"/>
          <StatCard title="Active Now" color="#22C55E" icon="lets-icons:check-fill" quantity="234" percentage={8.5} comment="From last month"/>
          <StatCard title="Avg. Delivery Time" decrease={true} color="#3B82F6" icon="mdi:clock" quantity="28 min." percentage={15.3} comment="From last month"/>
          <StatCard title="Total Earnings"  color="#A855F7" icon="bx:dollar" quantity="$1,200" percentage={12} comment="From last month"/>
        </div>
        {/* Search section */}
        <div className="flex flex-col gap-2 w-full rounded-md p-4 bg-white">
          <div className="flex  gap-4 justify-between">
            <div className="gap-2 justify-start w-[80%] flex items-center">
              <div className="w-[100%] md:w-[30%]"><SearchBar/></div>
              <div className="hidden md:flex gap-2">
                <Dropdown options={options1}/>
                <Dropdown options={options2}/>
                <Dropdown options={options3}/>
              </div>
            </div>
            <div className="flex gap-2 items-center ">
              <Icon icon="mingcute:grid-line" width={24} className="inline text-bodyText"/>
              <Icon icon="material-symbols:list-rounded" width={32} className="inline text-primary"/>
            </div>
          </div>
          <div className="flex md:hidden gap-2 flex-wrap">
            <Dropdown options={options1}/>
            <Dropdown options={options2}/>
            <Dropdown options={options2}/>
          </div>
        </div>
        {/* Vendors */}
        <div className={`${cardStyle}`}>
          <AllRiders/>
        </div>
      </div>
    </div>
  );
}

function SubHeader() {
  return (
    <div className="flex flex-col gap-1 p-4">
      <div className="w-full flex  justify-between items-center ">
        <div>
          <h1>Riders Management</h1>
        </div>
        <div className="flex gap-2">
          <Button title="Export" className="" secondary={true} icon="material-symbols:download-rounded"/>
          <Button title="Add Rider" className="" icon="mingcute:add-fill"/>
        </div>
      </div>
      <p className="text-xs sm:text-sm">Manage delivery riders, track performance, and monitor earnings</p>
    </div>
  )
}

export default Riders;
