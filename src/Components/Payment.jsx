import React, { useState } from 'react';
import { CreditCard, Shield, CheckCircle, Clock, DollarSign, Building2 } from 'lucide-react';

const Payment = ({ onPayment }) => {
  const [selectedPlan, setSelectedPlan] = useState('premium');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');

  const plans = [
    {
      id: 'basic',
      name: 'Basic Plan',
      price: 99,
      duration: '1 Month',
      features: [
        'Up to 5 Departments',
        'Basic Seat Management',
        'Email Support',
        'Data Export'
      ],
      color: 'border-gray-300',
      popular: false
    },
    {
      id: 'premium',
      name: 'Premium Plan',
      price: 199,
      duration: '3 Months',
      features: [
        'Unlimited Departments',
        'Advanced Analytics',
        'Priority Support',
        'Custom Reports',
        'API Access',
        'Multi-user Access'
      ],
      color: 'border-blue-500 ring-2 ring-blue-200',
      popular: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise Plan',
      price: 399,
      duration: '6 Months',
      features: [
        'Everything in Premium',
        'Dedicated Support',
        'Custom Integration',
        'Advanced Security',
        'Training Sessions',
        'SLA Guarantee'
      ],
      color: 'border-purple-300',
      popular: false
    }
  ];

  const handlePayment = async () => {
    setIsProcessing(true);
    await new Promise(resolve => setTimeout(resolve, 3000)); // simulate payment
    setIsProcessing(false);
    onPayment(true);
  };

  const handleSkipPayment = () => {
    onPayment(true);
  };

  const selectedPlanData = plans.find(plan => plan.id === selectedPlan);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl p-8">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-blue-100 p-4 rounded-full">
              <Building2 className="w-8 h-8 text-blue-600" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Choose Your Plan</h1>
          <p className="text-gray-600">Select the perfect plan for your college seat management needs</p>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-xl p-6 cursor-pointer transition-all ${
                selectedPlan === plan.id
                  ? `${plan.color} bg-blue-50`
                  : 'border border-gray-200 hover:border-blue-300'
              }`}
              onClick={() => setSelectedPlan(plan.id)}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="text-center mb-4">
                <h3 className="text-xl font-bold text-gray-900">{plan.name}</h3>
                <div className="mt-2">
                  <span className="text-3xl font-bold text-blue-600">${plan.price}</span>
                  <span className="text-gray-600">/{plan.duration}</span>
                </div>
              </div>

              <ul className="space-y-3 mb-6">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-sm text-gray-700">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="flex justify-center">
                <div className={`w-4 h-4 rounded-full border-2 ${
                  selectedPlan === plan.id
                    ? 'bg-blue-600 border-blue-600'
                    : 'border-gray-300'
                }`}>
                  {selectedPlan === plan.id && (
                    <div className="w-2 h-2 bg-white rounded-full m-0.5"></div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Payment Method Selection */}
        <div className="bg-gray-50 rounded-xl p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Method</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div
              className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                paymentMethod === 'card'
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-blue-300'
              }`}
              onClick={() => setPaymentMethod('card')}
            >
              <div className="flex items-center">
                <CreditCard className="w-5 h-5 text-blue-600 mr-3" />
                <div>
                  <p className="font-medium text-gray-900">Credit/Debit Card</p>
                  <p className="text-sm text-gray-600">Visa, Mastercard, American Express</p>
                </div>
              </div>
            </div>

            <div
              className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                paymentMethod === 'upi'
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-blue-300'
              }`}
              onClick={() => setPaymentMethod('upi')}
            >
              <div className="flex items-center">
                <DollarSign className="w-5 h-5 text-blue-600 mr-3" />
                <div>
                  <p className="font-medium text-gray-900">UPI Payment</p>
                  <p className="text-sm text-gray-600">Google Pay, PhonePe, Paytm</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Summary */}
        <div className="bg-blue-50 rounded-xl p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Summary</h3>
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-700">{selectedPlanData?.name}</span>
            <span className="font-semibold">${selectedPlanData?.price}</span>
          </div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-700">Duration</span>
            <span className="text-gray-700">{selectedPlanData?.duration}</span>
          </div>
          <div className="border-t border-blue-200 pt-2 mt-4">
            <div className="flex justify-between items-center">
              <span className="text-lg font-bold text-gray-900">Total Amount</span>
              <span className="text-lg font-bold text-blue-600">${selectedPlanData?.price}</span>
            </div>
          </div>
        </div>

        {/* Security Notice */}
        <div className="flex items-center justify-center mb-6 text-sm text-gray-600">
          <Shield className="w-4 h-4 mr-2" />
          <span>Your payment information is secure and encrypted</span>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={handlePayment}
            disabled={isProcessing}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {isProcessing ? (
              <>
                <Clock className="w-4 h-4 mr-2 animate-spin" />
                Processing Payment...
              </>
            ) : (
              <>
                <CreditCard className="w-4 h-4 mr-2" />
                Pay ${selectedPlanData?.price}
              </>
            )}
          </button>
          
          <button
            onClick={handleSkipPayment}
            className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
          >
            Skip Payment (Demo)
          </button>
        </div>

        <div className="mt-4 text-center">
          <p className="text-sm text-gray-500">
            You can upgrade or change your plan anytime from the dashboard
          </p>
        </div>
      </div>
    </div>
  );
};

export default Payment;
