import {Button} from "../../components/Button";
import { StatCard } from "../../components/StatCard";
import AssetUtilizationChart from "./components/AssetUtilizationChart";
import ReportCard from "./components/ReportCard";

const cardStyle = "rounded-md p-4 bg-white";
function ProviderDashboard() {
  return (
    <div>
      <SubHeader/>
      {/* Main */}
      <div className="p-4 px-8 flex flex-col gap-6">
        <div className="flex gap-4 justify-between flex-wrap">
          <StatCard title="Total Active Rentals" color="#3B82F6" icon="fa6-solid:handshake" quantity="240" percentage={12} comment="Compared to last month"/>
          <StatCard title="Assets in Maintenance" color="#22C55E" icon="fa-solid:tools" quantity="23" comment="4 urgent repairs"/>
          <StatCard title="Available for Rent" color="#F7660C" icon="eos-icons:package" quantity="156" percentage={15.3} comment="Ready to deploy"/>
          <StatCard title="Potential Recovery Value" decrease={true} color="#A855F7" icon="fa-solid:coins" quantity="$284K" percentage={3.2} comment="From active rentals"/>
        </div>
        <div className="flex flex-col md:flex-row gap-8 sm:gap-0 w-full justify-between">
          <div className={`${cardStyle} max-h-[55vh] w-full flex flex-col gap-4 md:w-[59%] overflow-y-scroll`}>
            <div className="flex flex-col text-bodyText">
              <p className="font-bold text-black">Urgents Alerts & Returns Queue</p>
              <p>Recent notifications and scheduled returns requiring attention</p>
            </div>
            <ReportCard
              id="1024"
              title="Leaking Pipe in Building A"
              customer="Acme Corp"
              asset="HVAC System #5"
              status="Urgent" 
              timeAgo="2 hours ago"
              onAction={() => alert("Viewing report 1024")}
            />
            <ReportCard
              id="1024"
              title="Leaking Pipe in Building A"
              customer="Acme Corp"
              asset="HVAC System #5"
              status="Maintenance" 
              timeAgo="2 hours ago"
              onAction={() => alert("Viewing report 1024")}
            />
            <ReportCard
              id="1024"
              title="Leaking Pipe in Building A"
              customer="Acme Corp"
              asset="HVAC System #5"
              status="Warning" 
              timeAgo="2 hours ago"
              onAction={() => alert("Viewing report 1024")}
            />
            <ReportCard
              id="1024"
              title="Leaking Pipe in Building A"
              customer="Acme Corp"
              asset="HVAC System #5"
              status="Scheduled" 
              timeAgo="2 hours ago"
              onAction={() => alert("Viewing report 1024")}
            />
          </div>
          <div className={`${cardStyle} w-full md:w-[39%]`}>
            <AssetUtilizationChart/>
          </div>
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
          <h1>Dashboard Overview</h1>
        </div>
        <div className="flex gap-2">
          <Button title="Register" className="" icon="mingcute:add-fill"/>
        </div>
      </div>
      <p className="text-xs sm:text-sm">Monitor your rental operations and asset performance</p>
    </div>
  )
}

export default ProviderDashboard;
