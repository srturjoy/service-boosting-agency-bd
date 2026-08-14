import React from 'react';
import {
  Facebook,
  Instagram,
  Youtube,
  Search,
  Video,
  BarChart3,
  Target,
  Sparkles,
  Share2,
  TrendingUp,
  LayoutGrid,
  Activity,
  Layers,
  Palette,
  MessageCircle,
  FileCheck,
  Zap,
  Globe,
  Radio,
  Sliders,
  DollarSign,
  PieChart,
  BadgeCheck,
  CheckCircle,
  ShoppingBag,
  Tv,
  Eye,
  Crosshair,
  UserCheck,
  Cpu,
  LineChart,
  MousePointerClick,
  FileSpreadsheet,
  Megaphone,
  Smartphone,
  Flame,
  ShieldCheck,
  Server,
  Code,
  Compass,
  Wand2,
  Image,
  Film,
  Camera,
  Play,
  Award,
  Link,
  Store,
  CreditCard,
  Headphones,
  Settings,
  RefreshCw,
  Mail,
  PieChart as ChartPie,
  KeyRound,
  FileText,
} from 'lucide-react';

interface ServiceIconProps {
  platform: string;
  category: string;
  slug?: string;
  className?: string;
  size?: number;
}

export const ServiceIcon: React.FC<ServiceIconProps> = ({
  platform,
  category,
  slug = '',
  className = 'w-5 h-5',
}) => {
  const s = slug.toLowerCase();

  // 1. WhatsApp Dedicated
  if (s.includes('whatsapp')) {
    return <MessageCircle className={className} />;
  }

  // 2. E-Commerce / Shopify / Dropshipping / Store / WooCommerce
  if (
    s.includes('shopify') ||
    s.includes('woocommerce') ||
    s.includes('ecommerce') ||
    s.includes('dropshipping') ||
    s.includes('product-upload') ||
    s.includes('merchant')
  ) {
    return <ShoppingBag className={className} />;
  }

  // 3. YouTube Platform & Services
  if (s.includes('youtube') || platform === 'youtube') {
    if (s.includes('seo') || s.includes('keyword') || s.includes('tag') || s.includes('title')) return <Search className={className} />;
    if (s.includes('monetiz') || s.includes('watch-time') || s.includes('growth')) return <Flame className={className} />;
    if (s.includes('subscriber') || s.includes('channel-growth')) return <UserCheck className={className} />;
    if (s.includes('views') || s.includes('watch') || s.includes('viral')) return <Eye className={className} />;
    if (s.includes('thumbnail') || s.includes('banner') || s.includes('art')) return <Image className={className} />;
    if (s.includes('shorts') || s.includes('video-edit')) return <Film className={className} />;
    if (s.includes('ads') || s.includes('in-stream') || s.includes('discovery')) return <Tv className={className} />;
    return <Youtube className={className} />;
  }

  // 4. TikTok Platform & Services
  if (s.includes('tiktok') || platform === 'tiktok') {
    if (s.includes('pixel') || s.includes('events-api') || s.includes('capi') || s.includes('tracking')) return <Activity className={className} />;
    if (s.includes('lead') || s.includes('conversion') || s.includes('sales')) return <Target className={className} />;
    if (s.includes('spark') || s.includes('influencer') || s.includes('creator')) return <Flame className={className} />;
    if (s.includes('ugc') || s.includes('creative') || s.includes('video')) return <Film className={className} />;
    return <Video className={className} />;
  }

  // 5. Google Ads & GA4 Ecosystem
  if (s.includes('google') || platform === 'google') {
    if (s.includes('shopping') || s.includes('merchant-center')) return <ShoppingBag className={className} />;
    if (s.includes('display') || s.includes('banner')) return <Tv className={className} />;
    if (s.includes('ga4') || s.includes('gtm') || s.includes('analytics') || s.includes('measurement')) return <BarChart3 className={className} />;
    if (s.includes('performance-max') || s.includes('pmax')) return <Zap className={className} />;
    if (s.includes('remarketing') || s.includes('conversion')) return <Crosshair className={className} />;
    if (s.includes('lead') || s.includes('call-only')) return <Target className={className} />;
    if (s.includes('app-campaign') || s.includes('install')) return <Smartphone className={className} />;
    if (s.includes('local') || s.includes('maps') || s.includes('my-business')) return <Globe className={className} />;
    return <Search className={className} />;
  }

  // 6. Meta / Facebook / Instagram Ecosystem
  if (platform === 'facebook' || platform === 'instagram' || platform === 'meta' || s.includes('facebook') || s.includes('meta')) {
    if (s.includes('instagram') || platform === 'instagram') {
      if (s.includes('reels') || s.includes('story')) return <Film className={className} />;
      if (s.includes('growth') || s.includes('followers')) return <TrendingUp className={className} />;
      return <Instagram className={className} />;
    }
    if (s.includes('pixel') || s.includes('capi') || s.includes('server') || s.includes('tracking')) return <Activity className={className} />;
    if (s.includes('verified') || s.includes('blue-badge') || s.includes('verification')) return <BadgeCheck className={className} />;
    if (s.includes('business-manager') || s.includes('business-suite') || s.includes('portfolio')) return <Layers className={className} />;
    if (s.includes('ad-account') || s.includes('disabled') || s.includes('unban') || s.includes('security')) return <ShieldCheck className={className} />;
    if (s.includes('message') || s.includes('messenger') || s.includes('chat')) return <MessageCircle className={className} />;
    if (s.includes('lead') || s.includes('sales') || s.includes('purchase')) return <Target className={className} />;
    if (s.includes('lookalike') || s.includes('retargeting') || s.includes('custom-audience')) return <Crosshair className={className} />;
    if (s.includes('page-setup') || s.includes('page-creation')) return <Store className={className} />;
    if (s.includes('page-optimization') || s.includes('settings')) return <Settings className={className} />;
    if (s.includes('group') || s.includes('community')) return <UserCheck className={className} />;
    if (s.includes('review') || s.includes('rating') || s.includes('reputation')) return <Award className={className} />;
    return <Facebook className={className} />;
  }

  // 7. Tracking, GA4, CAPI, Server-Side Tagging
  if (category === 'tracking' || category === 'technical-tracking' || platform === 'analytics') {
    if (s.includes('server') || s.includes('sgtm') || s.includes('stape') || s.includes('gcp')) return <Server className={className} />;
    if (s.includes('ga4') || s.includes('dashboard') || s.includes('looker') || s.includes('report')) return <BarChart3 className={className} />;
    if (s.includes('sheet') || s.includes('data') || s.includes('excel')) return <FileSpreadsheet className={className} />;
    if (s.includes('cro') || s.includes('click') || s.includes('heat-map')) return <MousePointerClick className={className} />;
    if (s.includes('deduplication') || s.includes('event-match')) return <Cpu className={className} />;
    return <Activity className={className} />;
  }

  // 8. Creative, Design, Video, Branding
  if (category === 'creative' || platform === 'creative') {
    if (s.includes('ai-video') || s.includes('ugc') || s.includes('reels') || s.includes('video-edit')) return <Video className={className} />;
    if (s.includes('cover') || s.includes('banner')) return <Image className={className} />;
    if (s.includes('logo') || s.includes('branding') || s.includes('guidelines')) return <Sparkles className={className} />;
    if (s.includes('copywriting') || s.includes('caption') || s.includes('content')) return <FileText className={className} />;
    if (s.includes('motion') || s.includes('animation')) return <Film className={className} />;
    return <Palette className={className} />;
  }

  // 9. SEO, Growth, Consultation, General Digital
  if (category === 'digital-other' || category === 'growth-consulting' || category === 'other-solutions') {
    if (s.includes('seo') || s.includes('backlink') || s.includes('audit')) return <Globe className={className} />;
    if (s.includes('consultation') || s.includes('strategy') || s.includes('session')) return <Megaphone className={className} />;
    if (s.includes('email') || s.includes('newsletter') || s.includes('sms')) return <Mail className={className} />;
    if (s.includes('roi') || s.includes('growth') || s.includes('scaling')) return <TrendingUp className={className} />;
    return <TrendingUp className={className} />;
  }

  // Default Fallbacks
  return <Sparkles className={className} />;
};
