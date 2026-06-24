import React from 'react';
import { CheckCircle, XCircle, Star } from 'lucide-react';
import { MOCK_REVIEWS } from '@/lib/mockData';
import StarRating from '@/components/shared/StarRating';

export default function AdminReviews() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl text-brand-dark">Reviews</h1>
        <p className="font-sans text-sm text-brand-muted mt-1">Moderate customer reviews</p>
      </div>

      <div className="space-y-4">
        {MOCK_REVIEWS.map(review => (
          <div key={review.id} className="ghost-stroke rounded-lg p-6 bg-white/50 hover-expand">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <p className="font-sans text-sm font-medium text-brand-dark">{review.user_name}</p>
                  <StarRating rating={review.rating} size={12} />
                  {review.is_verified_purchase && (
                    <span className="text-[10px] font-sans bg-brand-accent text-brand-primary px-2 py-0.5 rounded-full">Verified</span>
                  )}
                  <span className={`text-[10px] font-sans font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                    review.is_approved ? 'bg-green-50 text-green-600' : 'bg-amber-50 text-amber-600'
                  }`}>
                    {review.is_approved ? 'Approved' : 'Pending'}
                  </span>
                </div>
                <p className="font-sans text-xs text-brand-muted mb-1">on <span className="text-brand-dark">{review.product_name}</span> · {review.created_date}</p>
                <p className="font-sans text-sm font-medium text-brand-dark mb-1">{review.title}</p>
                <p className="font-sans text-sm text-brand-muted">{review.comment}</p>
              </div>
              <div className="flex items-center gap-2 ml-4">
                {!review.is_approved && (
                  <button className="flex items-center gap-1 px-3 py-1.5 bg-green-50 text-green-600 rounded-sm text-xs font-sans font-medium hover:bg-green-100 transition-colors">
                    <CheckCircle size={12} /> Approve
                  </button>
                )}
                <button className="flex items-center gap-1 px-3 py-1.5 bg-red-50 text-red-600 rounded-sm text-xs font-sans font-medium hover:bg-red-100 transition-colors">
                  <XCircle size={12} /> Reject
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}