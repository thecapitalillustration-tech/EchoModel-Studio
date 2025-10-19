import React from 'react';
import type { Campaign } from '../types';

interface CampaignManagerProps {
  campaigns: Campaign[];
  onSelectCampaign: (campaign: Campaign) => void;
}

export const CampaignManager: React.FC<CampaignManagerProps> = ({ campaigns, onSelectCampaign }) => {
  return (
    <div className="p-6 bg-brand-secondary rounded-lg">
      <h2 className="text-xl font-bold mb-4">Past Campaigns</h2>
      {campaigns.length === 0 ? (
        <p className="text-gray-400">You haven't generated any campaigns yet.</p>
      ) : (
        <div className="space-y-4">
          {campaigns.map(campaign => (
            <div 
              key={campaign.id} 
              className="flex items-center justify-between p-3 bg-brand-primary rounded-lg cursor-pointer hover:bg-gray-800 transition-colors"
              onClick={() => onSelectCampaign(campaign)}
            >
              <div className="flex items-center gap-4">
                <img src={campaign.model.avatarBase64 ? `data:image/png;base64,${campaign.model.avatarBase64}` : ''} alt={campaign.model.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <p className="font-semibold">{campaign.productCategory}</p>
                  <p className="text-sm text-gray-400">with {campaign.model.name} - {new Date(campaign.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
              <span className="text-sm font-mono bg-brand-secondary px-2 py-1 rounded">
                {campaign.generatedImages.length} images
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
