import { useState } from 'react';
import { 
  Package, 
  DollarSign, 
  Clock, 
  Users, 
  Plus, 
  Check, 
  Phone,
  Edit,
  FileText,
  Calendar,
  TrendingUp
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { mockOrders, mockCustomers, mockDailyStats, mockMenuItems } from '../data/mockData';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface MakerDashboardProps {
  onSwitchToCustomer: () => void;
}

export function MakerDashboard({ onSwitchToCustomer }: MakerDashboardProps) {
  const [selectedTab, setSelectedTab] = useState('dashboard');
  const [selectedCustomer, setSelectedCustomer] = useState<string | null>(null);
  const [todaysMenu, setTodaysMenu] = useState('');

  const handleWhatsAppContact = (phone: string, customerName: string) => {
    const message = encodeURIComponent(`Hi ${customerName}, this is regarding your tiffin order. Please let me know if you need anything.`);
    window.open(`https://wa.me/${phone.replace('+', '')}?text=${message}`, '_blank');
  };

  const handleMarkDelivered = (orderId: string) => {
    console.log(`Marking order ${orderId} as delivered`);
  };

  const handleSendPaymentReminder = (customerId: string) => {
    const customer = mockCustomers.find(c => c.id === customerId);
    if (customer) {
      const message = encodeURIComponent(`Hi ${customer.name}, hope you're enjoying our tiffin service! Your pending payment is ₹${customer.pendingAmount}. Please pay when convenient. Thank you!`);
      window.open(`https://wa.me/${customer.phone.replace('+', '')}?text=${message}`, '_blank');
    }
  };

  const todaysOrders = mockOrders.filter(order => order.deliveryDate === '2025-10-03');
  const pendingOrders = todaysOrders.filter(order => order.status !== 'delivered');
  const pendingPaymentCustomers = mockCustomers.filter(customer => customer.paymentStatus === 'pending');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1>Rekhaben's Kitchen</h1>
              <p className="text-muted-foreground">Dashboard</p>
            </div>
            <Button 
              variant="outline" 
              onClick={onSwitchToCustomer}
            >
              Customer View
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        <Tabs value={selectedTab} onValueChange={setSelectedTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="orders">Orders</TabsTrigger>
            <TabsTrigger value="customers">Customers</TabsTrigger>
            <TabsTrigger value="menu">Menu</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            {/* Today's Overview */}
            <div>
              <h2 className="mb-4">Today: October 3, 2025</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Orders Today</CardTitle>
                    <Package className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{mockDailyStats.totalOrders}</div>
                    <p className="text-xs text-muted-foreground">+2 from yesterday</p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Revenue Today</CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">₹{mockDailyStats.totalRevenue}</div>
                    <p className="text-xs text-muted-foreground">+₹180 from yesterday</p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Pending Deliveries</CardTitle>
                    <Clock className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{mockDailyStats.pendingDeliveries}</div>
                    <p className="text-xs text-muted-foreground">Due by 1 PM</p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">New Customers</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{mockDailyStats.newCustomers}</div>
                    <p className="text-xs text-muted-foreground">This week</p>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Today's Menu */}
            <Card>
              <CardHeader>
                <CardTitle>Today's Menu</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <ImageWithFallback 
                      src={mockMenuItems[0].image} 
                      alt="Today's Menu"
                      className="w-24 h-24 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h3 className="font-medium">{mockMenuItems[0].name}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{mockMenuItems[0].items.join(' • ')}</p>
                      <p className="font-semibold mt-2">₹{mockMenuItems[0].price}/tiffin</p>
                    </div>
                    <Button variant="outline" size="sm">
                      <Edit className="h-4 w-4 mr-2" />
                      Edit
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Payment Overview */}
            <Card>
              <CardHeader>
                <CardTitle>Payment Overview - October</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Sales</p>
                    <p className="text-xl font-bold">₹47,280</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Collected</p>
                    <p className="text-xl font-bold text-green-600">₹39,100</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Pending</p>
                    <p className="text-xl font-bold text-orange-600">₹8,180</p>
                  </div>
                </div>
                
                {pendingPaymentCustomers.length > 0 && (
                  <div className="mt-4">
                    <h4 className="font-medium mb-2">Pending Payments</h4>
                    <div className="space-y-2">
                      {pendingPaymentCustomers.slice(0, 3).map(customer => (
                        <div key={customer.id} className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                          <div>
                            <p className="font-medium">{customer.name}</p>
                            <p className="text-sm text-muted-foreground">₹{customer.pendingAmount} pending</p>
                          </div>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleSendPaymentReminder(customer.id)}
                          >
                            Send Reminder
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="orders" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2>Orders Today ({todaysOrders.length})</h2>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <FileText className="h-4 w-4 mr-2" />
                  Export to Excel
                </Button>
                <Button variant="outline" size="sm">
                  Send Bills
                </Button>
              </div>
            </div>
            
            <div className="space-y-3">
              {todaysOrders.map(order => (
                <Card key={order.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <h3 className="font-medium">{order.customerName}</h3>
                          <Badge variant={order.status === 'delivered' ? 'default' : 'secondary'}>
                            {order.status}
                          </Badge>
                          <Badge variant={order.paymentStatus === 'paid' ? 'default' : 'destructive'}>
                            {order.paymentStatus === 'paid' ? '✓ Paid' : '❌ Pending Payment'}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                          {order.items.map(item => `${item.quantity} ${item.name}`).join(', ')} • ₹{order.totalAmount}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">{order.deliveryAddress}</p>
                      </div>
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleWhatsAppContact(mockCustomers.find(c => c.id === order.customerId)?.phone || '', order.customerName)}
                        >
                          <Phone className="h-4 w-4" />
                        </Button>
                        {order.status !== 'delivered' && (
                          <Button 
                            size="sm"
                            onClick={() => handleMarkDelivered(order.id)}
                          >
                            <Check className="h-4 w-4 mr-1" />
                            Mark Delivered
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="customers" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2>My Customers ({mockCustomers.length})</h2>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Customer
              </Button>
            </div>
            
            <div className="space-y-3">
              {mockCustomers.map(customer => (
                <Card key={customer.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <h3 className="font-medium">{customer.name}</h3>
                          <Badge variant={customer.paymentStatus === 'paid' ? 'default' : 'destructive'}>
                            {customer.paymentStatus === 'paid' ? 'Paid' : `₹${customer.pendingAmount} pending`}
                          </Badge>
                          {customer.customPrice && (
                            <Badge variant="outline">Special: ₹{customer.customPrice}/tiffin</Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                          {customer.totalOrders} orders • Last order: {customer.lastOrderDate}
                        </p>
                        {customer.notes && (
                          <p className="text-xs text-muted-foreground mt-1">Note: {customer.notes}</p>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button size="sm" variant="outline">
                              <Edit className="h-4 w-4 mr-1" />
                              Edit Price
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Set Custom Price for {customer.name}</DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div>
                                <Label>Base Price: ₹85</Label>
                              </div>
                              <div>
                                <Label htmlFor="customPrice">Custom Price for this customer</Label>
                                <Input 
                                  id="customPrice"
                                  type="number" 
                                  placeholder="Enter custom price"
                                  defaultValue={customer.customPrice}
                                />
                              </div>
                              <div>
                                <Label htmlFor="reason">Reason (optional)</Label>
                                <Textarea 
                                  id="reason"
                                  placeholder="e.g., Bulk discount, Regular customer, Family friend"
                                />
                              </div>
                              <Button className="w-full">Save Custom Price</Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleWhatsAppContact(customer.phone, customer.name)}
                        >
                          <Phone className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="menu" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2>Menu Management</h2>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add New Item
              </Button>
            </div>
            
            {/* Today's Menu Update */}
            <Card>
              <CardHeader>
                <CardTitle>Update Today's Menu</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="todaysMenu">What did you cook today?</Label>
                  <Textarea 
                    id="todaysMenu"
                    placeholder="Describe today's menu items..."
                    value={todaysMenu}
                    onChange={(e) => setTodaysMenu(e.target.value)}
                  />
                </div>
                <div className="flex gap-2">
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Dish Photos
                  </Button>
                  <Button variant="outline">
                    Use Yesterday's Menu
                  </Button>
                </div>
                <Button className="w-full">Update Menu</Button>
              </CardContent>
            </Card>

            {/* Weekly Schedule */}
            <Card>
              <CardHeader>
                <CardTitle>This Week's Schedule</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-5 gap-4">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map(day => (
                    <div key={day} className="text-center">
                      <p className="font-medium mb-2">{day}</p>
                      <Button variant="outline" size="sm" className="w-full">
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4">
                  <Calendar className="h-4 w-4 mr-2" />
                  I'll update daily
                </Button>
              </CardContent>
            </Card>

            {/* Current Menu Items */}
            <Card>
              <CardHeader>
                <CardTitle>Current Menu Items</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockMenuItems.filter(item => item.makerId === '1').map(item => (
                    <div key={item.id} className="flex gap-4 p-4 border rounded-lg">
                      <ImageWithFallback 
                        src={item.image} 
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h3 className="font-medium">{item.name}</h3>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                        <p className="text-sm mt-1">{item.items.join(' • ')}</p>
                        <p className="font-semibold mt-2">₹{item.price}</p>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}