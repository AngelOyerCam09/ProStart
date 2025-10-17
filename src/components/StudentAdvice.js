import React from 'react';  
import { motion } from 'framer-motion';  
import { Play, FileText, Image } from 'lucide-react';  
import { mockCompanyAdvice } from '../mock/applications'; 
import prostartImage from '../Slide-1.jpg';
import slide1Image from '../Slide-2.jpg';



const StudentAdvice = ({ onBack }) => {  
  const adviceContent = [  
    {  
      title: 'Cómo actuar en tu primera entrevista',  
      type: 'video',  
      url: 'https://www.youtube.com/embed/toYqGCBi1gM', // Reemplaza con video real  
      description: 'Aprende tips esenciales para impresionar en entrevistas laborales.'  
    },  
    {  
      title: 'Cómo armar tu primer CV',  
      type: 'video',  
      url: 'https://www.youtube.com/embed/Rl7a8LWM0L4', // Reemplaza  
      description: 'Guía paso a paso para crear un CV que destaque tus habilidades.'  
    },  
    {  
      title: '5 grandes consejos para practicantes',  
      type: 'video',  
      url: 'https://www.youtube.com/embed/BdTtrczZMYo', // Reemplaza  
      description: 'Guía paso a paso para crear un CV que destaque tus habilidades.'  
    },  
    {  
      title: 'Mentalidad exitosa',  
      type: 'video',  
      url: 'https://www.youtube.com/embed/pI3EgEamWWA', // Reemplaza  
      description: 'Guía paso a paso para crear un CV que destaque tus habilidades.'  
    },  
    {  
      title: 'Infograma: Errores comunes en entrevistas',  
      type: 'image' ,  
        url: prostartImage, 
      description: 'Visualiza los errores más frecuentes y cómo evitarlos.'  
    },  
    {  
      title: 'Infograma: Estructura ideal de CV',  
      type: 'image',  
      url: slide1Image,  
      description: 'Descubre la estructura perfecta para tu currículum.'  
    }  
  ];  

  return (  
    <div className="min-h-screen bg-gradient-to-br from-emerald-100 via-cyan-100 to-blue-100 p-4 pt-32">  
      <motion.div  
        initial={{ opacity: 0, y: 20 }}  
        animate={{ opacity: 1, y: 0 }}  
        className="space-y-6"  
      >  
        <div className="flex items-center space-x-2 mb-6">  
          <button  
            onClick={onBack}  
            className="flex items-center space-x-2 text-gray-600 hover:text-emerald-600"  
          >  
            <Play size={20} />  
            <span>Volver a vacantes</span>  
          </button>  
        </div>  

        <h1 className="text-3xl font-bold text-gray-800 text-center mb-8">Consejos para tu carrera</h1>  

        <div className="bg-white rounded-3xl p-6 shadow-xl">  
          <h2 className="text-xl font-bold text-gray-800 mb-4">Videos educativos</h2>  
          <div className="grid md:grid-cols-2 gap-6">  
            {adviceContent.filter(item => item.type === 'video').map((item, index) => (  
              <motion.div  
                key={index}  
                className="bg-gray-50 rounded-2xl p-4"  
                whileHover={{ scale: 1.02 }}  
              >  
                <iframe  
                  className="w-full h-80 rounded-lg"  
                  src={item.url}  
                  title={item.title}  
                  frameBorder="0"  
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"  
                  allowFullScreen  
                ></iframe>  
                <h3 className="font-semibold mt-2">{item.title}</h3>  
                <p className="text-gray-600 text-sm">{item.description}</p>  
              </motion.div>  
            ))}  
          </div>  
        </div>  

        <div className="bg-white rounded-3xl p-6 shadow-xl">  
          <h2 className="text-xl font-bold text-gray-800 mb-4"> Recursos visuales</h2>  
          <div className="grid md:grid-cols-2 gap-6">  
            {adviceContent.filter(item => item.type === 'image').map((item, index) => (  
              <motion.div  
                key={index}  
                className="bg-gray-50 rounded-2xl p-4 text-center"  
                whileHover={{ scale: 1.02 }}  
              >  
                <Image size={24} className="mx-auto mb-2 text-emerald-600" />  
                <img  
                  src={item.url}  
                  alt={item.title}  
                  className="w-full h-65 object-cover rounded-lg mb-2"  
                />  
                <h3 className="font-semibold">{item.title}</h3>  
                <p className="text-gray-600 text-sm">{item.description}</p>  
              </motion.div>  
            ))}  
          </div>  
        </div>  

        <div className="bg-white rounded-3xl p-6 shadow-xl">  
          <h2 className="text-xl font-bold text-gray-800 mb-4">Recomendaciones de empresas</h2>  
          <div className="space-y-4">  
            {mockCompanyAdvice.map((advice, index) => (  
              <motion.div  
                key={index}  
                className="bg-emerald-50 border-l-4 border-emerald-500 p-4 rounded-r-2xl"  
                whileHover={{ x: 4 }}  
              >  
                <div className="flex items-center space-x-3">  
                  <FileText size={20} className="text-emerald-600" />  
                  <div>  
                    <h4 className="font-semibold text-gray-800">{advice.company}</h4>  
                    <p className="text-gray-600">{advice.tip}</p>  
                    {advice.type === 'video' && (  
                      <iframe  
                        className="w-full h-32 mt-2 rounded-lg"  
                        src={advice.url}  
                        title={advice.tip}  
                        frameBorder="0"  
                        allowFullScreen  
                      ></iframe>  
                    )}  
                    {advice.type === 'infographic' && (  
                      <img src={advice.image} alt={advice.tip} className="w-full h-32 mt-2 rounded-lg object-cover" />  
                    )}  
                  </div>  
                </div>  
              </motion.div>  
            ))}  
          </div>  
          <p className="text-sm text-gray-500 mt-4">Más recomendaciones se cargan diariamente de nuestras empresas aliadas.</p>  
        </div>  
      </motion.div>  
    </div>  
  );  
};  

export default StudentAdvice;