import { owner, ProfileImage, restaurant } from "../../../assets/images";
import { Icon } from "@iconify/react/dist/iconify.js";

export const Reviews = () => {

    return (
    <div className="flex w-full flex-col">
        <div className="flex w-full gap-4 mb-2 justify-between items-center">
            <p className="font-bold">Customer Reviews</p>
            <p className="font-bold text-primary cursor-pointer">View All</p>
        </div>
        {/* Recent Payouts */}
        <div className="flex flex-col gap-1 py-4">
            <RecentReviewCard
                reviewerName="John Doe"
                reviewerImage={owner}
                review="The food was absolutely delicious and the delivery was prompt. Highly recommend!"
                itemsOrdered="Butter Chicken, Garlic Naan"  
                orderNumber="ORD-45"
                time="Today, 2:30 PM"
                rating={4}
            />
            <RecentReviewCard
                reviewerName="John Doe"
                reviewerImage={ProfileImage}
                review="The food was absolutely delicious and the delivery was prompt. Highly recommend!"
                itemsOrdered="Butter Chicken, Garlic Naan"  
                orderNumber="ORD-45"
                time="Today, 2:30 PM"
                rating={3}
                reply="Thank you for your feedback! We're glad you enjoyed your meal."
                replier="Spice City Garden"
                replyTime="2 hours ago"
            />
            <RecentReviewCard
                reviewerName="John Doe"
                reviewerImage={owner}
                review="The food was absolutely delicious and the delivery was prompt. Highly recommend!"
                itemsOrdered="Butter Chicken, Garlic Naan"  
                orderNumber="ORD-45"
                time="Today, 2:30 PM"
                rating={4}
            />
            <RecentReviewCard
                reviewerName="John Doe"
                reviewerImage={ProfileImage}
                review="The food was absolutely delicious and the delivery was prompt. Highly recommend!"
                itemsOrdered="Butter Chicken, Garlic Naan"  
                orderNumber="ORD-45"
                time="Today, 2:30 PM"
                rating={3}
                reply="Thank you for your feedback! We're glad you enjoyed your meal."
                replier="Spice City Garden"
                replyTime="2 hours ago"
            />
        </div>
    </div>
  );
}


interface RecentReviewCardProps {
  review: string;
  reviewerName: string;
  reviewerImage: string;
  itemsOrdered: string;
  orderNumber: string;
  time: string;
  rating: number;
  reply?: string;
  replier?: string;
  replyTime?: string;
}

const RecentReviewCard: React.FC<RecentReviewCardProps> = ({ review, reply, replier, replyTime, reviewerImage, reviewerName, itemsOrdered,
  orderNumber, time, rating, 
 }) => {
    
  return (
    <div className="border-t-1 border-bgColor w-full flex flex-col py-6 p-4 gap-4 justify-between ">
      <div className="flex justify-between gap-4 w-full">
        {/* Customer's details */}
        <div className="flex items-center gap-2">
          <img src={reviewerImage} alt={reviewerName} className="size-10  rounded-full cursor-pointer"/>
          <div className="flex flex-col text-black">
            <p className="font-bold text-sm sm:text-lg">{reviewerName}</p>
            <p className="text-bodyText text-xs sm:text-sm">Order #{orderNumber} • {time}</p>
          </div>
        </div>
        {/* rating */}
        <div className="flex  justify-center items-center">
          {Array.from({ length: 5 }).map((_, i) => (
            <Icon
              key={i}
              icon="mdi:star"
              width={20}
              color={rating > i ? "#EAB308" : "#D1D5DB "}
            />
          ))}
        </div>
      </div>
      {/* Review */}
      <div>
          <p className="text-black text-sm sm:text-lg">{review}</p>
      </div>
      {/* Reply */}
      {reply && replier && replyTime && <div className="bg-bgColor rounded-md p-4 flex items-start gap-2">
        <img src={restaurant} alt="restaurant" className="size-8  rounded-full cursor-pointer"/>
        <div className=" flex flex-col gap-1 text-black">
          <p className="font-bold text-sm">{replier} replied:</p>
          <p className="font-bold text-sm text-bodyText">{reply}</p>
          <p className="text-bodyText text-xs">{replyTime}</p>
        </div>
      </div>}
      {/* Items Ordered */}
      <div className="flex ">
        <p className="text-bodyText font-bold text-xs sm:text-sm">Items: {itemsOrdered}</p>
      </div>
    </div>
  );
};