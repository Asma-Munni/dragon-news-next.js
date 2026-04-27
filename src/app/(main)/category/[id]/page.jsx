import LeftSidebar from '@/components/homepage/news/LeftSidebar';
import NewsCard from '@/components/homepage/news/NewsCard';
import RightSidebar from '@/components/homepage/news/RightSidebar';
import { getCategories, getNewsByCategoryId } from '@/lib/data';
import React from 'react';




const NewsCategoryPage = async({params}) => {
    const {id} = await params;
    console.log(id, "paramsRes")

    const categories = await getCategories();
    const news = await getNewsByCategoryId(id);
    return (
         <div className="grid grid-cols-12 gap-4 w-11/12 mx-auto my-[60px]">
      <div className="  col-span-3">
        
       <LeftSidebar categories={categories} activeId={id}></LeftSidebar>
      


      </div>
      <div className=" col-span-6">
        <h2 className='mb-6 text-xl'>Al news by categories</h2>
        <div className="space-y-4"> 
            
            {news.length >0 ?
            (news.map(n=>{
        return<NewsCard key={n._id}
        news={n}
        ></NewsCard>
       })): (<h2 className='font-bold text-4xl my-7 text-center'>No news found</h2>)}</div> 
      
      </div>
      {/*rightside */}
       <div className="font-bold text-xl  col-span-3">
        <RightSidebar></RightSidebar>
      </div>
    </div>
    );
};

export default NewsCategoryPage;