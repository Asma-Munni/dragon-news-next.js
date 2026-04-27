import React from 'react';
import Marquee from 'react-fast-marquee';

const BreakingNews = () => {
    return (
        <div className='flex justify-between gap-4 items-center bg-gray-200 py-4 w-11/12 mx-auto px-2'>
            <button className='btn bg-pink-500 text-white'>Latest News</button>
            <Marquee pauseOnHover={true}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex, quibusdam illo. Modi dicta aliquid neque natus exercitationem asperiores excepturi in sequi accusamus amet earum reprehenderit, quibusdam illo magni facilis eius tenetur expedita quaerat. Voluptate dolore iusto at esse reprehenderit dolores tempore, blanditiis ad quibusdam, cupiditate harum pariatur ratione vero, ab nulla repellendus aliquid odit deserunt? Sunt quia expedita dicta voluptates, eum iste accusantium incidunt, saepe natus rem reprehenderit tenetur porro, voluptate sint debitis quam numquam est quis maxime voluptatibus unde. Omnis vitae aspernatur animi saepe eveniet minus recusandae tempore ducimus id, ab tempora ea illum veniam aperiam cumque excepturi ex totam perferendis asperiores assumenda, dolores numquam sint, facere commodi? Explicabo quidem ullam dicta. Saepe ut libero totam laudantium eius? Consectetur voluptatem tenetur praesentium rerum ut, pariatur dolore, error nobis perspiciatis ex animi quae, molestias id! Ipsa quis quisquam doloremque adipisci et iure dolor, atque dicta quasi dolores necessitatibus nesciunt rerum consectetur corrupti! Itaque fugiat illum tempora rem repellendus nostrum magnam, placeat repudiandae deserunt nisi veniam recusandae mollitia sed excepturi et dolores similique quod iure? Possimus enim vero facere, harum delectus, velit modi molestias nisi earum exercitationem dicta. Cum asperiores velit error eligendi nesciunt at praesentium assumenda voluptatum doloremque. Odio, exercitationem.</Marquee>
        </div>
    );
};

export default BreakingNews;