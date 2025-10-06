import React, { useState, useEffect } from 'react';
import './home.css';
import { BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import Library from '../library/library';
import Feed from '../feed/feed';
import Trending from '../trending/trending';
import Favourite from '../favourite/favourite';
import Player from '../player/player';
import Sidebar from '../../components/sidebar/sidebar';


export default function Home() {
return (
     <Router>
        <div className='main-body'>
            <Sidebar />
             <Routes>
                 <Route path='/' element={<Library />} />
                 <Route path='/feed' element={<Feed />} />
                 <Route path='/trending' element={<Trending />} />
                 <Route path='/favourite' element={<Favourite />} />
                 <Route path='/player' element={<Player />} />
            </Routes>
        </div>
       
    </Router>
)
};
