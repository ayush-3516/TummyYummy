import { useState } from 'react';
import { MapPin, Search, Star, Clock, Phone, Heart } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { mockMakers, mockMenuItems, mockReviews } from '../data/mockData';

interface CustomerViewProps {
  onSwitchToMaker: () => void;
}

export function CustomerView({ onSwitchToMaker }: CustomerViewProps) {
  const [selectedLocation, setSelectedLocation] = useState('Satellite, Ahmedabad');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMaker, setSelectedMaker] = useState<string | null>(null);

  const handleWhatsAppContact = (phone: string, makerName: string) => {
    const message = encodeURIComponent(`Hi ${makerName}, I'd like to order your tiffin for tomorrow. Can you please confirm availability?`);
    window.open(`https://wa.me/${phone.replace('+', '')}?text=${message}`, '_blank');
  };

  const handleOrderNow = (makerId: string, menuItemId: string) => {
    // This would typically open an order modal or navigate to order page
    console.log(`Ordering from maker ${makerId}, item ${menuItemId}`);
  };

  if (selectedMaker) {
    const maker = mockMakers.find(m => m.id === selectedMaker);
    const menuItems = mockMenuItems.filter(item => item.makerId === selectedMaker);
    const reviews = mockReviews.filter(review => review.makerId === selectedMaker);

    if (!maker) return null;

    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-md mx-auto px-4 py-3">
            <div className="flex items-center justify-between">
              <Button 
                variant="ghost" 
                onClick={() => setSelectedMaker(null)}
                className="p-2"
              >
                ← Back
              </Button>
              <Button 
                variant="ghost" 
                onClick={onSwitchToMaker}
                className="p-2"
              >
                Maker Dashboard
              </Button>
            </div>
          </div>
        </div>

        {/* Maker Profile */}
        <div className="max-w-md mx-auto bg-white">
          <div className="relative h-48">
            <ImageWithFallback 
              src={maker.kitchenImage} 
              alt={maker.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 right-4">
              <Button size="sm" variant="secondary" className="rounded-full w-10 h-10 p-0">
                <Heart className="h-4 w-4" />
              </Button>
            </div>
          </div>
          
          <div className="p-4">
            <div className="flex items-start justify-between">
              <div>
                <h1>{maker.name}</h1>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span>{maker.rating}</span>
                    <span className="text-muted-foreground">({maker.reviewCount} reviews)</span>
                  </div>
                </div>
                <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                  <span>📍 {maker.distance} km away</span>
                  <span>👩‍🍳 {maker.yearsOfCooking} years experience</span>
                </div>
                {maker.certified && (
                  <Badge variant="secondary" className="mt-2">✓ Certified Kitchen</Badge>
                )}
              </div>
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => handleWhatsAppContact(maker.phone, maker.name)}
              >
                <Phone className="h-4 w-4 mr-1" />
                Contact
              </Button>
            </div>
            
            <p className="mt-3 text-muted-foreground">{maker.description}</p>
          </div>
        </div>

        {/* Today's Menu */}
        <div className="max-w-md mx-auto px-4 py-4">
          <h2 className="mb-4">Today's Menu</h2>
          <div className="space-y-4">
            {menuItems.map(item => (
              <Card key={item.id}>
                <CardContent className="p-4">
                  <div className="flex gap-3">
                    <ImageWithFallback 
                      src={item.image} 
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h3 className="font-medium">{item.name}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                      
                      <div className="mt-2">
                        <p className="text-sm">Includes:</p>
                        <p className="text-xs text-muted-foreground">{item.items.join(' • ')}</p>
                      </div>
                      
                      <div className="flex items-center justify-between mt-3">
                        <div>
                          <span className="font-semibold">₹{item.price}</span>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            Order by {item.orderBy}
                          </div>
                        </div>
                        <Button 
                          size="sm"
                          onClick={() => handleOrderNow(maker.id, item.id)}
                        >
                          Order Now
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Reviews */}
        <div className="max-w-md mx-auto px-4 py-4">
          <h3 className="mb-4">Recent Reviews</h3>
          <div className="space-y-3">
            {reviews.map(review => (
              <Card key={review.id}>
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                      {review.customerName.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-sm">{review.customerName}</span>
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i} 
                              className={`h-3 w-3 ${i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{review.comment}</p>
                      <p className="text-xs text-muted-foreground mt-1">{review.date}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-md mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-orange-500" />
              <div>
                <p className="text-sm text-muted-foreground">Delivering to</p>
                <p className="font-medium">{selectedLocation}</p>
              </div>
            </div>
            <Button 
              variant="ghost" 
              onClick={onSwitchToMaker}
              className="text-sm"
            >
              Maker Dashboard
            </Button>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="max-w-md mx-auto px-4 py-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search for homemade Gujarati..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Today's Menu */}
      <div className="max-w-md mx-auto px-4">
        <h2 className="mb-4">Today's Menu 🍱</h2>
        <div className="grid grid-cols-3 gap-3 mb-6">
          {mockMenuItems.map(item => {
            const maker = mockMakers.find(m => m.id === item.makerId);
            return (
              <Card key={item.id} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardContent className="p-3">
                  <ImageWithFallback 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-20 object-cover rounded-lg mb-2"
                  />
                  <p className="font-medium text-sm">{item.name}</p>
                  <p className="text-sm text-muted-foreground">{maker?.name}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="font-semibold text-sm">₹{item.price}</span>
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      <span className="text-xs">{maker?.rating}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Popular Kitchens */}
        <h3 className="mb-4">Popular Kitchens</h3>
        <div className="space-y-4">
          {mockMakers.map(maker => (
            <Card 
              key={maker.id} 
              className="cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => setSelectedMaker(maker.id)}
            >
              <CardContent className="p-4">
                <div className="flex gap-3">
                  <ImageWithFallback 
                    src={maker.image} 
                    alt={maker.name}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-medium">{maker.name}</h4>
                        <p className="text-sm text-muted-foreground">{maker.speciality}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm">{maker.rating}</span>
                            <span className="text-xs text-muted-foreground">({maker.reviewCount})</span>
                          </div>
                          <span className="text-xs text-muted-foreground">• {maker.distance} km</span>
                        </div>
                        <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          <span>Order by 10 AM</span>
                        </div>
                      </div>
                      {maker.certified && (
                        <Badge variant="secondary" className="text-xs">✓ Certified</Badge>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div className="h-20"></div>
    </div>
  );
}