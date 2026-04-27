import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { CiBookmarkCheck, CiShare2, CiStar } from "react-icons/ci";
import { FaEye } from 'react-icons/fa';

const NewsCard = ({news}) => {
    return (
        <div>
            <div className="card bg-base-100 shadow-sm">
  
  <div className="card-body">
    <figure>
    <Image
      src={news.image_url}
      alt="news.author?.name"
      height={300} 
      width={300}
      className='w-full p-4' />
  </figure>
  <p className=' line-clamp-3'>{news.details}</p>
  <div className='flex items-center justify-between'>
    <div className='flex items-center gap-2'>
        <h2 className='flex items-center gap-2'> <CiStar />{news.rating.number}</h2>
        <h2 className='flex items-center gap-2'> <FaEye /> {news.total_view}</h2>
       
    </div>
    <Link href={`/details/${news._id}`}><button className='btn'>See Details</button></Link>
    
  </div>
    {/*Author info */}
    <div className='flex justify-between items-center bg-slate-200 '>
        <div className='flex gap-1 items-center'>
            <Image 
            src={news.author?.img} 
            alt='news.author?.name' 
            height={40} 
            width={40}
            className='rounded-full'
            />
            <div>
                <h2 className='font-semibold'>{news.author?.name}</h2>
                <p className='font-xs'>{news.author?.published_date}</p>
            </div>
            
        </div>
        <div className='flex justify-between items-center'>
                <CiShare2 className='text-xl'/>
                <CiBookmarkCheck className='text-xl'/>
            </div>
        
    </div>
    <h2 className="card-title">{news.title}</h2>
   
    <div className="card-actions justify-end">
      <button className="btn btn-primary">Buy Now</button>
    </div>
  </div>
</div>
        </div>
    );
};

export default NewsCard;