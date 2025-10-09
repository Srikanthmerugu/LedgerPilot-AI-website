import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiSearch, 
  FiFilter, 
  FiHeart, 
  FiShare2, 
  FiChevronLeft, 
  FiChevronRight,
  FiStar,
  FiMapPin,
 
} from 'react-icons/fi';
import { FaSignLanguage } from 'react-icons/fa';
import { BsFillDropletFill } from 'react-icons/bs';

const Features2 = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedCar, setSelectedCar] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const filters = [
    { id: 'all', label: 'All Cars' },
    { id: 'suv', label: 'SUV' },
    { id: 'sedan', label: 'Sedan' },
    { id: 'sports', label: 'Sports' },
    { id: 'luxury', label: 'Luxury' },
  ];

  const cars = [
    {
      id: 1,
      name: 'Tesla Model S',
      type: 'sedan',
      price: 89990,
      rating: 4.8,
      reviews: 142,
      image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      specs: {
        range: '396 mi',
        topSpeed: '200 mph',
        acceleration: '1.99s 0-60 mph',
        drive: 'AWD'
      },
      color: 'Deep Blue Metallic',
      location: 'Los Angeles, CA'
    },
    {
      id: 2,
      name: 'Porsche 911',
      type: 'sports',
      price: 107200,
      rating: 4.9,
      reviews: 218,
      image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      specs: {
        range: '19 mpg',
        topSpeed: '191 mph',
        acceleration: '2.7s 0-60 mph',
        drive: 'RWD'
      },
      color: 'GT Silver Metallic',
      location: 'Miami, FL'
    },
    {
      id: 3,
      name: 'Range Rover Velar',
      type: 'suv',
      price: 76500,
      rating: 4.7,
      reviews: 189,
      image: 'https://images.unsplash.com/photo-1549399542-7e82138d0d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      specs: {
        range: '22 mpg',
        topSpeed: '135 mph',
        acceleration: '5.3s 0-60 mph',
        drive: 'AWD'
      },
      color: 'Eiger Grey',
      location: 'Denver, CO'
    },
    {
      id: 4,
      name: 'Audi e-tron GT',
      type: 'luxury',
      price: 104900,
      rating: 4.8,
      reviews: 156,
      image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      specs: {
        range: '238 mi',
        topSpeed: '152 mph',
        acceleration: '3.9s 0-60 mph',
        drive: 'AWD'
      },
      color: 'Tactical Green',
      location: 'Seattle, WA'
    },
    {
      id: 5,
      name: 'BMW i8',
      type: 'sports',
      price: 147500,
      rating: 4.6,
      reviews: 204,
      image: 'https://images.unsplash.com/photo-1544636331-ece79d20d73a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      specs: {
        range: '18 mpg',
        topSpeed: '155 mph',
        acceleration: '4.2s 0-60 mph',
        drive: 'AWD'
      },
      color: 'Sophisto Grey',
      location: 'New York, NY'
    },
    {
      id: 6,
      name: 'Mercedes-Benz S-Class',
      type: 'luxury',
      price: 111800,
      rating: 4.9,
      reviews: 276,
      image: 'https://images.unsplash.com/photo-1622933017993-7311c5bdf5b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      specs: {
        range: '23 mpg',
        topSpeed: '130 mph',
        acceleration: '4.4s 0-60 mph',
        drive: 'AWD'
      },
      color: 'Obsidian Black',
      location: 'Chicago, IL'
    },
  ];

  const filteredCars = activeFilter === 'all' 
    ? cars 
    : cars.filter(car => car.type === activeFilter);

  const nextCar = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === filteredCars.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevCar = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? filteredCars.length - 1 : prevIndex - 1
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold text-gray-900 mb-4"
          >
            Premium Car Collection
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Discover the finest selection of luxury and performance vehicles
          </motion.p>
        </div>

        {/* Search and Filter Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4"
        >
          <div className="relative w-full md:w-96">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search by model, brand, or feature..."
              className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div className="flex items-center gap-2">
            <FiFilter className="text-gray-500" />
            <span className="text-gray-700 font-medium">Filter:</span>
            <div className="flex flex-wrap gap-2">
              {filters.map(filter => (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    activeFilter === filter.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Car Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
        >
          <AnimatePresence>
            {filteredCars.map((car, index) => (
              <motion.div
                key={car.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
              >
                <div className="relative">
                  <img 
                    src={car.image} 
                    alt={car.name}
                    className="w-full h-56 object-cover"
                  />
                  <button className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-md hover:bg-gray-100">
                    <FiHeart className="text-gray-600" />
                  </button>
                  <span className="absolute top-4 left-4 px-3 py-1 bg-blue-600 text-white text-xs font-medium rounded-full">
                    {car.type.toUpperCase()}
                  </span>
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-gray-900">{car.name}</h3>
                    <div className="flex items-center">
                      <FiStar className="text-yellow-400 mr-1" />
                      <span className="text-gray-700">{car.rating}</span>
                      <span className="text-gray-500 ml-1">({car.reviews})</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center text-gray-500 text-sm mb-4">
                    <FiMapPin className="mr-1" />
                    <span>{car.location}</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center">
                      <FaSignLanguage className="text-blue-500 mr-2" />
                      <span className="text-sm">{car.specs.range}</span>
                    </div>
                    <div className="flex items-center">
                      <BsFillDropletFill className="text-blue-500 mr-2" />
                      <span className="text-sm">{car.specs.drive}</span>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-2xl font-bold text-blue-600">${car.price.toLocaleString()}</p>
                      <p className="text-sm text-gray-500">starting price</p>
                    </div>
                    <button 
                      onClick={() => setSelectedCar(car)}
                      className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Details
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Featured Car Carousel */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-2xl shadow-xl overflow-hidden mb-12"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent z-10" />
            <img 
              src={filteredCars[currentIndex]?.image} 
              alt={filteredCars[currentIndex]?.name}
              className="w-full h-96 object-cover"
            />
            
            <div className="absolute bottom-6 left-6 z-20 text-white">
              <h2 className="text-3xl font-bold mb-2">{filteredCars[currentIndex]?.name}</h2>
              <p className="text-xl">${filteredCars[currentIndex]?.price.toLocaleString()}</p>
            </div>
            
            <button 
              onClick={prevCar}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 p-3 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30"
            >
              <FiChevronLeft className="text-white text-2xl" />
            </button>
            
            <button 
              onClick={nextCar}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 p-3 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30"
            >
              <FiChevronRight className="text-white text-2xl" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Car Detail Modal */}
      <AnimatePresence>
        {selectedCar && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedCar(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-white p-6 border-b flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-900">{selectedCar.name}</h2>
                <button 
                  onClick={() => setSelectedCar(null)}
                  className="p-2 hover:bg-gray-100 rounded-full"
                >
                  <FiX className="text-xl" />
                </button>
              </div>
              
              <div className="p-6">
                <img 
                  src={selectedCar.image} 
                  alt={selectedCar.name}
                  className="w-full h-80 object-cover rounded-lg mb-6"
                />
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-3">Specifications</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Range:</span>
                        <span className="font-medium">{selectedCar.specs.range}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Top Speed:</span>
                        <span className="font-medium">{selectedCar.specs.topSpeed}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Acceleration (0-60 mph):</span>
                        <span className="font-medium">{selectedCar.specs.acceleration}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Drive:</span>
                        <span className="font-medium">{selectedCar.specs.drive}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold mb-3">Details</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Color:</span>
                        <span className="font-medium">{selectedCar.color}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Location:</span>
                        <span className="font-medium">{selectedCar.location}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Rating:</span>
                        <span className="font-medium flex items-center">
                          <FiStar className="text-yellow-400 mr-1" />
                          {selectedCar.rating} ({selectedCar.reviews} reviews)
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-3xl font-bold text-blue-600">${selectedCar.price.toLocaleString()}</p>
                    <p className="text-sm text-gray-500">starting price</p>
                  </div>
                  <div className="flex gap-3">
                    <button className="px-4 py-2 border border-gray-300 rounded-lg flex items-center hover:bg-gray-50">
                      <FiShare2 className="mr-2" />
                      Share
                    </button>
                    <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                      Schedule Test Drive
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Features2;