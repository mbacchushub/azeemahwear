import axios from 'axios';

const api = axios.create({
  baseURL: `${process.env.WORDPRESS_SITE_URL}/wp-json/wc/v3`,
  auth: {
    username: process.env.WC_CONSUMER_KEY!,
    password: process.env.WC_CONSUMER_SECRET!
  },
  headers: {
    'Content-Type': 'application/json',
  }
});

export default api;
