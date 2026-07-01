import React, { useState, useEffect } from 'react';
import Heading from '../atmos/Heading';
import Text from '../atmos/Text';
import './Greeting.css';

export default function Greeting() {
  const [greeting, setGreeting] = useState('Good afternoon');
  const [formattedDate, setFormattedDate] = useState('');

  useEffect(() => {
    const updateTimeBasedContent = () => {
      const now = new Date();
      const hour = now.getHours();
      
      // Determine greeting based on local hour
      let greetingText = 'Good afternoon';
      if (hour >= 5 && hour < 12) {
        greetingText = 'Good morning';
      } else if (hour >= 12 && hour < 17) {
        greetingText = 'Good afternoon';
      } else if (hour >= 17 && hour < 22) {
        greetingText = 'Good evening';
      } else {
        greetingText = 'Good night';
      }
      setGreeting(greetingText);

      // Format date: "Month DD, YYYY"
      const options = { month: 'long', day: 'numeric', year: 'numeric' };
      setFormattedDate(now.toLocaleDateString('en-US', options));
    };

    updateTimeBasedContent();
    
    // Update every minute to handle hour-boundary transitions
    const interval = setInterval(updateTimeBasedContent, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="greeting-molecule">
      <Heading level={1} className="greeting-title">
        {greeting} <span className="wave-emoji">👋</span>
      </Heading>
      <Text variant="date" className="greeting-date">
        {formattedDate}
      </Text>
    </div>
  );
}
