import React, { useContext, useState } from 'react'
import { assets } from '../../assets/assets'
import { Context } from '../../Context/Context'
import './sidebar.css'

function SideBar() {
  const [extended, setExtended] = useState(true)
  const {onSent, previousPrompt,setRecentPrompt,newChat} = useContext(Context)
  const loadPrompt = async(prompt)=>{
    setRecentPrompt(prompt)
    await onSent(prompt)
  }
  return (
  <div className={`sidebar sidebar-fade min-h-screen flex flex-col justify-between bg-gray-100 shadow-lg transition-all ${extended ? 'w-70 p-3' : 'w-20 p-2'}`}>
      <div>
        <img onClick={() => setExtended(prev => !prev)} className="w-8 mb-6 block cursor-pointer" src={assets.menu_icon} alt="Menu" />
        <div onClick={()=>newChat()} className={`flex items-center bg-white text-sm cursor-pointer text-gray-600 rounded-full shadow hover:bg-gray-200 transition ${extended ? 'gap-3 px-3 py-2 mb-6' : 'justify-center mb-6 py-2'}`}>
          <img className="w-6" src={assets.plus_icon} alt="New Chat" />
          {extended && <p className="font-medium">New Chat</p>}
        </div>
        {extended && (
          <div>
            <p className="text-xs font-semibold text-gray-500 mb-2 ml-1">Recent</p>
            {previousPrompt.map((item,index)=>{
                  return (
                        <div key={index} onClick={()=> loadPrompt(item)
                          
                        } className="flex items-center gap-2 p-2 rounded-lg text-gray-700 cursor-pointer hover:bg-gray-200 transition">
                           <img className="w-5" src={assets.message_icon} alt="Recent" />
                            <p className="truncate" >{item.slice(0,18)}...</p>
                        </div>
                  )
            })}
            
          </div>
        )}
      </div>
      <div className="flex flex-col gap-2 mb-2">
        <div className={`flex items-center p-2 rounded-lg text-gray-700 cursor-pointer hover:bg-gray-200 transition ${extended ? 'gap-2' : 'justify-center'}`}>
          <img className="w-5" src={assets.question_icon} alt="Help" />
          {extended && <p className="text-sm">Help</p>}
        </div>
        <div className={`flex items-center p-2 rounded-lg text-gray-700 cursor-pointer hover:bg-gray-200 transition ${extended ? 'gap-2' : 'justify-center'}`}>
          <img className="w-5" src={assets.history_icon} alt="Activity" />
          {extended && <p className="text-sm">Activity</p>}
        </div>
        <div className={`flex items-center p-2 rounded-lg text-gray-700 cursor-pointer hover:bg-gray-200 transition ${extended ? 'gap-2' : 'justify-center'}`}>
          <img className="w-5" src={assets.setting_icon} alt="Settings" />
          {extended && <p className="text-sm">Settings</p>}
        </div>
      </div>
    </div>
  )
}

export default SideBar