'use client';
import { Button } from 'react-bootstrap';
import { sendGAEvent } from '@next/third-parties/google';

// "RISERVA UN TAVOLO" button for the staff & premises page. It lives in its
// own client component so the page itself can stay a server component.
export default function ReserveButton({ className }: { className?: string }) {
  const handleClick = () => {
    sendGAEvent('event', 'prenota_click', {
      button_location: 'staff_premises_page',
      restaurant: 'Hero Burger Predazzo',
    });
  };

  return (
    <Button
      as="a"
      href="https://heroburger.plateform.app/"
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className={className}
    >
      RISERVA UN TAVOLO
    </Button>
  );
}
