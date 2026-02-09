import { RidersRow } from "./RidersRow";
import { owner } from "../../../assets/images";

export default function RidersTable() {
  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200">
      <table className="min-w-full bg-white text-sm">
        <thead className="bg-gray-50 text-gray-600 font-medium">
          <tr>
            <th className="px-4 py-3 text-left">Rider</th>
            <th className="px-4 py-3 text-left">Status</th>
            <th className="px-4 py-3 text-left">Zone</th>
            <th className="px-4 py-3 text-left">Deliveries</th>
            <th className="px-4 py-3 text-left">Rating</th>
            <th className="px-4 py-3 text-left">Earnings</th>
            <th className="px-4 py-3 text-left">Last Active</th>
            <th className="px-4 py-3 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          <RidersRow
            name="Naruto Uzumaki"
            image={owner}
            zone="Lagos, Nigeria"
            status="Active"
            deliveries="245"    
            earnings="$5,240"
            rating="4.2"
            lastActive="Jan 15, 2022"
          />
          <RidersRow
            name="Sasuke Uchiha"
            image={owner}
            zone="Lagos, Nigeria"
            status="Active"
            deliveries="245"    
            earnings="$5,240"
            rating="4.2"
            lastActive="Jan 15, 2022"
          />
          <RidersRow
            name="Midoriya Izuku"
            image={owner}
            zone="Lagos, Nigeria"
            status="Active"
            deliveries="245"    
            earnings="$5,240"
            rating="4.2"
            lastActive="Jan 15, 2022"
          />
          <RidersRow
            name="Sanji Vinsmoke"
            image={owner}
            zone="Lagos, Nigeria"
            status="Active"
            deliveries="245"    
            earnings="$5,240"
            rating="4.2"
            lastActive="Jan 15, 2022"
          />
          
        </tbody>
      </table>
    </div>
  );
}
