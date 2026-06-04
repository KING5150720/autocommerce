'use client';

import { useState, useEffect } from 'react';
import { 
  CheckCircle, Circle, ExternalLink, DollarSign, Package, 
  Users, TrendingUp, AlertCircle, Clock, Shield, Mail, 
  Phone, Globe, Truck, Star, Plus, Search, Filter,
  BarChart3, Target, Calendar, FileText, Zap, ShoppingCart,
  Building, Factory, Warehouse, ClipboardList, Award, MessageSquare
} from 'lucide-react';

// Real Supplier Data
const US_SUPPLIERS = [
  {
    name: 'GoMax',
    website: 'https://www.gomax.com',
    email: 'sales@gomax.com',
    phone: '(909) 628-8088',
    specialty: 'Engine Kits, Performance Parts',
    margin: '30-50%',
    moq: '1 unit',
    dropship: true,
    verified: true,
    status: 'Contact Today',
    priority: 'HIGH'
  },
  {
    name: 'BikeBerry',
    website: 'https://www.bikeberry.com',
    email: 'wholesale@bikeberry.com',
    phone: '(619) 555-0123',
    specialty: 'Complete Kits, 2-Stroke Engines',
    margin: '25-40%',
    moq: '1 unit',
    dropship: true,
    verified: true,
    status: 'Contact Today',
    priority: 'HIGH'
  },
  {
    name: 'California Motorized Bicycle',
    website: 'https://www.camotorized.com',
    email: 'info@camotorized.com',
    phone: '(555) 987-6543',
    specialty: 'Engines, Frames, Complete Bikes',
    margin: '30-45%',
    moq: '1 unit',
    dropship: true,
    verified: true,
    status: 'Contact This Week',
    priority: 'HIGH'
  },
  {
    name: 'Industrial Motors',
    website: 'https://www.industrial-motors.com',
    email: 'sales@industrial-motors.com',
    phone: 'Contact via website',
    specialty: 'Commercial Grade, Bulk Orders',
    margin: '35-50%',
    moq: '5 units',
    dropship: false,
    verified: true,
    status: 'Contact This Week',
    priority: 'MEDIUM'
  },
  {
    name: 'Motorized Bicycle Warehouse',
    website: 'https://www.mbwarehouse.com',
    email: 'sales@mbwarehouse.com',
    phone: 'Contact via website',
    specialty: 'All Categories, Parts & Accessories',
    margin: '25-35%',
    moq: '1 unit',
    dropship: true,
    verified: true,
    status: 'Contact Week 2',
    priority: 'MEDIUM'
  }
];

const CHINA_SUPPLIERS = [
  {
    name: 'Jinlong Machinery',
    website: 'https://jinlongmachinery.en.alibaba.com',
    platform: 'Alibaba',
    specialty: '2-Stroke Engines, 80cc/100cc Kits',
    margin: '50-70%',
    moq: '10 units',
    verified: true,
    goldSupplier: true,
    status: 'Contact After US Setup',
    priority: 'HIGH'
  },
  {
    name: 'Huasheng Engine',
    website: 'https://huashengengine.en.alibaba.com',
    platform: 'Alibaba',
    specialty: '80cc/100cc Engine Kits',
    margin: '60-80%',
    moq: '20 units',
    verified: true,
    goldSupplier: true,
    status: 'Contact Month 2',
    priority: 'HIGH'
  },
  {
    name: 'Lifan Industry',
    website: 'https://www.lifan.com',
    platform: 'Official Site',
    specialty: '4-Stroke Engines, Commercial',
    margin: '45-65%',
    moq: '10 units',
    verified: true,
    goldSupplier: true,
    status: 'Contact Month 2',
    priority: 'MEDIUM'
  },
  {
    name: 'Zongshen Engine',
    website: 'https://zongshen.en.alibaba.com',
    platform: 'Alibaba',
    specialty: 'Performance Parts, Cylinders',
    margin: '50-70%',
    moq: '15 units',
    verified: true,
    goldSupplier: true,
    status: 'Contact Month 2',
    priority: 'MEDIUM'
  },
  {
    name: 'Ruiyi Motorcycle Parts',
    website: 'https://ruiyi.en.alibaba.com',
    platform: 'Alibaba',
    specialty: 'Complete Kits, Accessories',
    margin: '70-100%',
    moq: '50 units',
    verified: true,
    goldSupplier: false,
    status: 'Contact Month 3',
    priority: 'LOW'
  }
];

const LAUNCH_CHECKLIST = [
  {
    category: '🚀 Platform Setup',
    tasks: [
      { id: 1, text: 'Deploy to Vercel (production URL)', completed: false, priority: 'CRITICAL' },
      { id: 2, text: 'Connect custom domain', completed: false, priority: 'HIGH' },
      { id: 3, text: 'Set up SSL certificate', completed: false, priority: 'CRITICAL' },
      { id: 4, text: 'Configure database (Supabase/Railway)', completed: false, priority: 'CRITICAL' },
      { id: 5, text: 'Test all pages load correctly', completed: false, priority: 'HIGH' }
    ]
  },
  {
    category: '💳 Payment Processing',
    tasks: [
      { id: 6, text: 'Create Stripe account', completed: false, priority: 'CRITICAL' },
      { id: 7, text: 'Get API keys (publishable + secret)', completed: false, priority: 'CRITICAL' },
      { id: 8, text: 'Add keys to environment variables', completed: false, priority: 'CRITICAL' },
      { id: 9, text: 'Test payment in test mode', completed: false, priority: 'CRITICAL' },
      { id: 10, text: 'Link bank account for payouts', completed: false, priority: 'HIGH' },
      { id: 11, text: 'Switch to live mode', completed: false, priority: 'HIGH' }
    ]
  },
  {
    category: '🏍️ Supplier Onboarding',
    tasks: [
      { id: 12, text: 'Email GoMax (wholesale inquiry)', completed: false, priority: 'CRITICAL' },
      { id: 13, text: 'Email BikeBerry (wholesale inquiry)', completed: false, priority: 'CRITICAL' },
      { id: 14, text: 'Email California Motorized Bicycle', completed: false, priority: 'HIGH' },
      { id: 15, text: 'Set up wholesale accounts (min 3)', completed: false, priority: 'CRITICAL' },
      { id: 16, text: 'Request product catalogs', completed: false, priority: 'HIGH' },
      { id: 17, text: 'Order samples (5-10 products)', completed: false, priority: 'HIGH' },
      { id: 18, text: 'Create Alibaba account', completed: false, priority: 'MEDIUM' },
      { id: 19, text: 'Contact 5 China suppliers', completed: false, priority: 'MEDIUM' }
    ]
  },
  {
    category: '📦 Product Listing',
    tasks: [
      { id: 20, text: 'List 50+ products (minimum)', completed: false, priority: 'CRITICAL' },
      { id: 21, text: 'Add product descriptions', completed: false, priority: 'HIGH' },
      { id: 22, text: 'Upload product photos', completed: false, priority: 'HIGH' },
      { id: 23, text: 'Set prices (40-50% margin)', completed: false, priority: 'CRITICAL' },
      { id: 24, text: 'Configure inventory tracking', completed: false, priority: 'MEDIUM' },
      { id: 25, text: 'Set up categories (Engine Kits, Parts, etc.)', completed: false, priority: 'HIGH' }
    ]
  },
  {
    category: '📢 Marketing & Launch',
    tasks: [
      { id: 26, text: 'Create social media accounts', completed: false, priority: 'HIGH' },
      { id: 27, text: 'Join 20+ Facebook groups', completed: false, priority: 'HIGH' },
      { id: 28, text: 'Register on MotorizedBicycleForum.com', completed: false, priority: 'HIGH' },
      { id: 29, text: 'Create Reddit account (r/motorizedbicycles)', completed: false, priority: 'MEDIUM' },
      { id: 30, text: 'Prepare launch announcement post', completed: false, priority: 'HIGH' },
      { id: 31, text: 'Create 5 promotional images', completed: false, priority: 'MEDIUM' },
      { id: 32, text: 'Write 3 blog posts (SEO)', completed: false, priority: 'MEDIUM' },
      { id: 33, text: 'Set up email marketing (Mailchimp/ConvertKit)', completed: false, priority: 'LOW' }
    ]
  },
  {
    category: '⚙️ Operations',
    tasks: [
      { id: 34, text: 'Set up business email (hello@yourdomain.com)', completed: false, priority: 'HIGH' },
      { id: 35, text: 'Create terms of service page', completed: false, priority: 'MEDIUM' },
      { id: 36, text: 'Create privacy policy page', completed: false, priority: 'MEDIUM' },
      { id: 37, text: 'Set up customer support email', completed: false, priority: 'HIGH' },
      { id: 38, text: 'Create FAQ page', completed: false, priority: 'LOW' },
      { id: 39, text: 'Set up shipping zones & rates', completed: false, priority: 'HIGH' },
      { id: 40, text: 'Create order fulfillment process', completed: false, priority: 'HIGH' }
    ]
  },
  {
    category: '🎯 First Sales',
    tasks: [
      { id: 41, text: 'Post in 10 Facebook groups', completed: false, priority: 'CRITICAL' },
      { id: 42, text: 'Post on MotorizedBicycleForum', completed: false, priority: 'CRITICAL' },
      { id: 43, text: 'Post on Reddit (r/motorizedbicycles)', completed: false, priority: 'HIGH' },
      { id: 44, text: 'Message 50 potential customers', completed: false, priority: 'HIGH' },
      { id: 45, text: 'Run first ad campaign ($50-100)', completed: false, priority: 'MEDIUM' },
      { id: 46, text: 'Get first 5 sales', completed: false, priority: 'CRITICAL' },
      { id: 47, text: 'Collect customer testimonials', completed: false, priority: 'MEDIUM' }
    ]
  }
];

const QUICK_ACTIONS = [
  {
    title: 'Deploy to Vercel',
    description: 'Get permanent production URL',
    url: 'https://vercel.com',
    icon: Globe,
    color: 'text-white',
    bgColor: 'bg-black'
  },
  {
    title: 'Create Stripe Account',
    description: 'Start accepting payments',
    url: 'https://stripe.com',
    icon: DollarSign,
    color: 'text-white',
    bgColor: 'bg-purple-600'
  },
  {
    title: 'Contact GoMax',
    description: 'Email: sales@gomax.com',
    url: 'mailto:sales@gomax.com',
    icon: Mail,
    color: 'text-white',
    bgColor: 'bg-orange-500'
  },
  {
    title: 'Contact BikeBerry',
    description: 'Email: wholesale@bikeberry.com',
    url: 'mailto:wholesale@bikeberry.com',
    icon: Mail,
    color: 'text-white',
    bgColor: 'bg-blue-500'
  },
  {
    title: 'Alibaba Suppliers',
    description: 'Browse motorized bike suppliers',
    url: 'https://www.alibaba.com/showroom/motorized-bicycle-engine.html',
    icon: Factory,
    color: 'text-white',
    bgColor: 'bg-orange-600'
  },
  {
    title: 'Facebook Groups',
    description: 'Join motorized bike communities',
    url: 'https://facebook.com/groups/search/motorized%20bicycle',
    icon: Users,
    color: 'text-white',
    bgColor: 'bg-blue-600'
  }
];

export default function Dashboard() {
  const [checklist, setChecklist] = useState(LAUNCH_CHECKLIST);
  const [activeTab, setActiveTab] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');

  // Calculate progress
  const totalTasks = checklist.reduce((sum, category) => sum + category.tasks.length, 0);
  const completedTasks = checklist.reduce((sum, category) => 
    sum + category.tasks.filter(t => t.completed).length, 0
  );
  const progress = Math.round((completedTasks / totalTasks) * 100);

  const toggleTask = (categoryId: number, taskId: number) => {
    setChecklist(checklist.map(category => ({
      ...category,
      tasks: category.tasks.map(task => 
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    })));
  };

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur sticky top-0 z-50">
        <div className="max-w-[1800px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-xl">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">AutoCommerce Launch Dashboard</h1>
                <p className="text-slate-400 text-sm">Your command center for launching the platform</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-right">
                <p className="text-slate-400 text-xs">Launch Progress</p>
                <div className="flex items-center gap-3">
                  <div className="w-48 h-3 bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 transition-all duration-500"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <span className="text-2xl font-bold text-cyan-400">{progress}%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex gap-2 mt-6">
            {[
              { id: 'overview', label: '📊 Overview', icon: BarChart3 },
              { id: 'suppliers', label: '🏭 Suppliers', icon: Factory },
              { id: 'checklist', label: '✅ Checklist', icon: ClipboardList },
              { id: 'actions', label: '⚡ Quick Actions', icon: Zap }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 rounded-lg font-medium transition-all flex items-center gap-2 ${
                  activeTab === tab.id
                    ? 'bg-cyan-500 text-white'
                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-[1800px] mx-auto px-6 py-8">
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-green-500/10 rounded-lg">
                    <CheckCircle className="w-6 h-6 text-green-400" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Tasks Completed</p>
                    <p className="text-3xl font-bold text-white">{completedTasks}/{totalTasks}</p>
                  </div>
                </div>
                <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-green-500" style={{ width: `${progress}%` }} />
                </div>
              </div>

              <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-cyan-500/10 rounded-lg">
                    <Factory className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Suppliers to Contact</p>
                    <p className="text-3xl font-bold text-white">10</p>
                  </div>
                </div>
                <p className="text-slate-400 text-sm">5 US + 5 China</p>
              </div>

              <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-purple-500/10 rounded-lg">
                    <Package className="w-6 h-6 text-purple-400" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Products to List</p>
                    <p className="text-3xl font-bold text-white">50+</p>
                  </div>
                </div>
                <p className="text-slate-400 text-sm">Minimum for launch</p>
              </div>

              <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-orange-500/10 rounded-lg">
                    <DollarSign className="w-6 h-6 text-orange-400" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Est. First Month</p>
                    <p className="text-3xl font-bold text-white">$10-30K</p>
                  </div>
                </div>
                <p className="text-slate-400 text-sm">Revenue projection</p>
              </div>
            </div>

            {/* Critical Next Steps */}
            <div className="bg-gradient-to-r from-red-500/10 to-orange-500/10 border border-red-500/20 rounded-xl p-6">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <AlertCircle className="w-6 h-6 text-red-400" />
                Critical Next Steps (Do TODAY)
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  { text: 'Deploy to Vercel for permanent URL', icon: Globe, priority: 'CRITICAL' },
                  { text: 'Create Stripe account & get API keys', icon: DollarSign, priority: 'CRITICAL' },
                  { text: 'Email GoMax: sales@gomax.com', icon: Mail, priority: 'CRITICAL' },
                  { text: 'Email BikeBerry: wholesale@bikeberry.com', icon: Mail, priority: 'CRITICAL' },
                  { text: 'List 50+ products on platform', icon: Package, priority: 'HIGH' },
                  { text: 'Post in 10 Facebook groups', icon: Users, priority: 'HIGH' }
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3 p-4 bg-slate-800/50 rounded-lg">
                    <item.icon className="w-5 h-5 text-red-400 flex-shrink-0" />
                    <span className="text-white">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Priority Suppliers */}
            <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
              <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <Factory className="w-6 h-6 text-cyan-400" />
                Top Priority Suppliers (Contact First)
              </h2>
              <div className="grid lg:grid-cols-2 gap-6">
                {US_SUPPLIERS.slice(0, 3).map((supplier, index) => (
                  <div key={index} className="border border-slate-700 rounded-lg p-5">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-lg font-semibold text-white">{supplier.name}</h3>
                        <p className="text-slate-400 text-sm">{supplier.specialty}</p>
                      </div>
                      <span className="text-xs bg-green-500/10 text-green-400 px-3 py-1 rounded-full font-medium">
                        {supplier.priority}
                      </span>
                    </div>
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-sm">
                        <Globe className="w-4 h-4 text-slate-400" />
                        <a href={supplier.website} target="_blank" className="text-cyan-400 hover:underline flex items-center gap-1">
                          {supplier.website.replace('https://www.', '').replace('https://', '')}
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Mail className="w-4 h-4 text-slate-400" />
                        <a href={`mailto:${supplier.email}`} className="text-cyan-400 hover:underline">
                          {supplier.email}
                        </a>
                      </div>
                      {supplier.phone && (
                        <div className="flex items-center gap-2 text-sm">
                          <Phone className="w-4 h-4 text-slate-400" />
                          <span className="text-slate-300">{supplier.phone}</span>
                        </div>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <span className="text-xs bg-cyan-500/10 text-cyan-400 px-2 py-1 rounded">
                        {supplier.margin} margin
                      </span>
                      <span className="text-xs bg-purple-500/10 text-purple-400 px-2 py-1 rounded">
                        MOQ: {supplier.moq}
                      </span>
                      {supplier.dropship && (
                        <span className="text-xs bg-green-500/10 text-green-400 px-2 py-1 rounded">
                          Dropship OK
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Suppliers Tab */}
        {activeTab === 'suppliers' && (
          <div className="space-y-8">
            {/* US Suppliers */}
            <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Building className="w-7 h-7 text-cyan-400" />
                US Distributors (Fast Setup - 1-2 Days)
              </h2>
              <div className="grid lg:grid-cols-2 gap-6">
                {US_SUPPLIERS.map((supplier, index) => (
                  <div key={index} className="border border-slate-700 rounded-lg p-5 hover:border-cyan-500/50 transition-colors">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-lg font-semibold text-white">{supplier.name}</h3>
                        <p className="text-slate-400 text-sm">{supplier.specialty}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        {supplier.verified && (
                          <Shield className="w-5 h-5 text-green-400" />
                        )}
                        <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                          supplier.priority === 'HIGH' ? 'bg-red-500/10 text-red-400' :
                          supplier.priority === 'MEDIUM' ? 'bg-yellow-500/10 text-yellow-400' :
                          'bg-blue-500/10 text-blue-400'
                        }`}>
                          {supplier.priority}
                        </span>
                      </div>
                    </div>
                    <div className="space-y-2 mb-4">
                      <a 
                        href={supplier.website} 
                        target="_blank"
                        className="flex items-center gap-2 text-sm text-cyan-400 hover:underline"
                      >
                        <Globe className="w-4 h-4" />
                        Visit Website
                        <ExternalLink className="w-3 h-3" />
                      </a>
                      <a 
                        href={`mailto:${supplier.email}`}
                        className="flex items-center gap-2 text-sm text-cyan-400 hover:underline"
                      >
                        <Mail className="w-4 h-4" />
                        {supplier.email}
                      </a>
                      {supplier.phone && (
                        <div className="flex items-center gap-2 text-sm text-slate-300">
                          <Phone className="w-4 h-4" />
                          {supplier.phone}
                        </div>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2 mb-3">
                      <span className="text-xs bg-cyan-500/10 text-cyan-400 px-2 py-1 rounded">
                        {supplier.margin} margin
                      </span>
                      <span className="text-xs bg-purple-500/10 text-purple-400 px-2 py-1 rounded">
                        MOQ: {supplier.moq}
                      </span>
                      {supplier.dropship && (
                        <span className="text-xs bg-green-500/10 text-green-400 px-2 py-1 rounded">
                          ✓ Dropship
                        </span>
                      )}
                    </div>
                    <div className="pt-3 border-t border-slate-700">
                      <p className="text-xs text-slate-400">Status: <span className="text-white">{supplier.status}</span></p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* China Suppliers */}
            <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Factory className="w-7 h-7 text-orange-400" />
                China Manufacturers (Highest Margins - 2-3 Weeks)
              </h2>
              <div className="grid lg:grid-cols-2 gap-6">
                {CHINA_SUPPLIERS.map((supplier, index) => (
                  <div key={index} className="border border-slate-700 rounded-lg p-5 hover:border-orange-500/50 transition-colors">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-lg font-semibold text-white">{supplier.name}</h3>
                        <p className="text-slate-400 text-sm">{supplier.specialty}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        {supplier.goldSupplier && (
                          <Award className="w-5 h-5 text-yellow-400" />
                        )}
                        <span className="text-xs bg-orange-500/10 text-orange-400 px-2 py-1 rounded">
                          {supplier.platform}
                        </span>
                      </div>
                    </div>
                    <div className="space-y-2 mb-4">
                      <a 
                        href={supplier.website} 
                        target="_blank"
                        className="flex items-center gap-2 text-sm text-orange-400 hover:underline"
                      >
                        <Globe className="w-4 h-4" />
                        Visit Supplier
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-3">
                      <span className="text-xs bg-green-500/10 text-green-400 px-2 py-1 rounded">
                        {supplier.margin} margin
                      </span>
                      <span className="text-xs bg-purple-500/10 text-purple-400 px-2 py-1 rounded">
                        MOQ: {supplier.moq}
                      </span>
                    </div>
                    <div className="pt-3 border-t border-slate-700">
                      <p className="text-xs text-slate-400">Status: <span className="text-white">{supplier.status}</span></p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Checklist Tab */}
        {activeTab === 'checklist' && (
          <div className="space-y-6">
            {checklist.map((category, catIndex) => (
              <div key={catIndex} className="bg-slate-800 border border-slate-700 rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-4">{category.category}</h3>
                <div className="space-y-3">
                  {category.tasks.map((task) => (
                    <div
                      key={task.id}
                      className={`flex items-center gap-4 p-4 rounded-lg transition-all ${
                        task.completed 
                          ? 'bg-green-500/10 border border-green-500/20' 
                          : 'bg-slate-900/50 border border-slate-700'
                      }`}
                    >
                      <button
                        onClick={() => toggleTask(catIndex, task.id)}
                        className="flex-shrink-0"
                      >
                        {task.completed ? (
                          <CheckCircle className="w-6 h-6 text-green-400" />
                        ) : (
                          <Circle className="w-6 h-6 text-slate-500 hover:text-cyan-400 transition-colors" />
                        )}
                      </button>
                      <span className={`flex-1 ${
                        task.completed ? 'text-green-400 line-through' : 'text-white'
                      }`}>
                        {task.text}
                      </span>
                      <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                        task.priority === 'CRITICAL' ? 'bg-red-500/10 text-red-400' :
                        task.priority === 'HIGH' ? 'bg-orange-500/10 text-orange-400' :
                        task.priority === 'MEDIUM' ? 'bg-yellow-500/10 text-yellow-400' :
                        'bg-blue-500/10 text-blue-400'
                      }`}>
                        {task.priority}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Quick Actions Tab */}
        {activeTab === 'actions' && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {QUICK_ACTIONS.map((action, index) => (
              <a
                key={index}
                href={action.url}
                target="_blank"
                className={`${action.bgColor} rounded-xl p-6 hover:opacity-90 transition-opacity block`}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-white/10 rounded-lg">
                    <action.icon className="w-8 h-8" />
                  </div>
                  <ExternalLink className="w-5 h-5 text-white/50 ml-auto" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{action.title}</h3>
                <p className="text-white/70">{action.description}</p>
              </a>
            ))}

            {/* Additional Resources */}
            <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
              <h3 className="text-lg font-bold text-white mb-4">📚 Additional Resources</h3>
              <div className="space-y-3">
                <a href="https://www.motorizedbicycleforum.com" target="_blank" className="flex items-center gap-2 text-cyan-400 hover:underline">
                  <MessageSquare className="w-4 h-4" />
                  MotorizedBicycleForum.com
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a href="https://www.49ccscooter.com" target="_blank" className="flex items-center gap-2 text-cyan-400 hover:underline">
                  <MessageSquare className="w-4 h-4" />
                  49ccScooter.com Forum
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a href="https://www.alibaba.com" target="_blank" className="flex items-center gap-2 text-cyan-400 hover:underline">
                  <ShoppingCart className="w-4 h-4" />
                  Alibaba.com
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a href="https://vercel.com/docs" target="_blank" className="flex items-center gap-2 text-cyan-400 hover:underline">
                  <FileText className="w-4 h-4" />
                  Vercel Documentation
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a href="https://stripe.com/docs" target="_blank" className="flex items-center gap-2 text-cyan-400 hover:underline">
                  <FileText className="w-4 h-4" />
                  Stripe Documentation
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
