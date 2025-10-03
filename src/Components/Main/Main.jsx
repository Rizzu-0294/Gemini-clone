import React, { useContext } from 'react'
import { assets } from '../../assets/assets'
import { Context } from '../../Context/Context'
import '../Main/Main.css'


function Main() {
    const { onSent, recentPrompt, showResult, loading, resultData, setInput, input } = useContext(Context)
    return (
        <div className="flex-1 min-h-screen bg-white flex flex-col items-center justify-center px-4 relative">
            <div className="w-full max-w-6xl flex items-center justify-between px-2 pt-8 pb-2">
                <p className="text-2xl font-semibold text-gray-700">Gemini</p>
                <img className="w-10 h-10 rounded-full border-2 border-gray-300 cursor-pointer" src={assets.user_icon} alt="User" />
            </div>
            {
                !showResult
                    ?
                    <>
                        <div className="w-full flex flex-col items-center justify-center mt-8 pb-32">
                            <h1 className="text-5xl md:text-6xl font-bold text-center mb-2 bg-gradient-to-r from-blue-500 via-purple-500 to-red-500 bg-clip-text text-transparent">Hello, <span className="font-bold">Dev.</span></h1>
                            <h2 className="text-3xl md:text-4xl font-semibold text-center text-gray-400 mb-12">How can I help you today?</h2>
                            <div className="w-full flex flex-wrap justify-center gap-6 mt-8">
                                <div className="bg-gray-100 rounded-xl shadow-md w-64 h-36 flex flex-col justify-between p-5 cursor-pointer hover:shadow-lg transition">
                                    <p className="text-gray-800 text-base">Suggest beautiful places to see on an upcoming road trip</p>
                                    <div className="flex justify-end items-end"><img className="w-6 h-6" src={assets.compass_icon} alt="Compass" /></div>
                                </div>
                                <div className="bg-gray-100 rounded-xl shadow-md w-64 h-36 flex flex-col justify-between p-5 cursor-pointer hover:shadow-lg transition">
                                    <p className="text-gray-800 text-base">Briefly summarize this concept: urban planning</p>
                                    <div className="flex justify-end items-end"><img className="w-6 h-6" src={assets.bulb_icon} alt="Bulb" /></div>
                                </div>
                                <div className="bg-gray-100 rounded-xl shadow-md w-64 h-36 flex flex-col justify-between p-5 cursor-pointer hover:shadow-lg transition">
                                    <p className="text-gray-800 text-base">Brainstorm team bonding activities for our work retreat</p>
                                    <div className="flex justify-end items-end"><img className="w-6 h-6" src={assets.message_icon} alt="Message" /></div>
                                </div>
                                <div className="bg-gray-100 rounded-xl shadow-md w-64 h-36 flex flex-col justify-between p-5 cursor-pointer hover:shadow-lg transition">
                                    <p className="text-gray-800 text-base">Improve the readability of the following code</p>
                                    <div className="flex justify-end items-end"><img className="w-6 h-6" src={assets.code_icon} alt="Code" /></div>
                                </div>
                            </div>
                        </div>
                    </>
                    : <div className="result max-w-3xl pt-0 pb-0 pl-3 pr-3   ">
                        <div className='m-3 flex items-center gap-3'>
                            <img className='rounded-full' src={assets.user_icon} alt="" />
                            <p>{recentPrompt}</p>
                        </div>
                        <div className='flex items-start gap-3'>
                            <img src={assets.gemini_icon} alt="" />
                            {loading
                                ? <div className='result_data w-full-screen flex  direction-col gap-2'>
                                    <div className='loader'></div>
                                    <div className='loader'></div>
                                    <div className='loader'></div>
                                </div>
                                : <p className="text-lg font-light leading-[<2
                        >]" dangerouslySetInnerHTML={{ __html: resultData }}></p>
                            }
                        </div>
                    </div>
            }

            {/* Input bar fixed at bottom, only visible when not loading */}
            {!loading && (
                <div className='main-bottom fixed left-0 right-0 bottom-0 flex flex-col items-center z-10'>
                    <div className='w-full max-w-3xl flex items-center justify-between gap-4 bg-gray-200 p-3 rounded-xl mb-2 mx-auto shadow-lg'>
                        <input onChange={(e) => setInput(e.target.value)} value={input} className='flex-1 bg-white border-none outline-none p-3 text-lg rounded-lg' type="text" placeholder='Enter a prompt here' />
                        <div className='flex items-center gap-3'>
                            <img className='w-6 cursor-pointer' src={assets.gallery_icon} alt="Gallery" />
                            <img className='w-6 cursor-pointer' src={assets.mic_icon} alt="Mic" />
                            {input ? <img onClick={() => onSent(input)} className='send-fade w-6 cursor-pointer ' src={assets.send_icon} alt="Send" />
                                : null}
                        </div>
                    </div>
                    <p className='gemini_text text-sm text-gray-500 mb-2 max-w-3xl mx-auto text-center'>Gemini may display inaccurate response info, including about people, so double-check its response. Your privacy and Gemini apps.</p>
                </div>
            )}
        </div>
    )
}

export default Main