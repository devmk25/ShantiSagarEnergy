export function normalizeMobile(value){
  const digits=value.replace(/[\s()-]/g,'').replace(/^(?:\+?91(?=\d{10}$)|0(?=\d{10}$))/,'')
  return /^[6-9]\d{9}$/.test(digits)?digits:''
}

export function whatsappLink({name,mobile,email,city,product,message,recipient,buyer,quantity}){
  const text=[
    'Hello Shantisagar Energy, I would like a solar inverter quote.',
    'Name: '+name.trim(),
    buyer && 'Customer type: '+buyer,
    'Mobile: +91 '+normalizeMobile(mobile),
    email.trim() && 'Email: '+email.trim(),
    'City: '+city.trim(),
    'Requirement: '+product,
    quantity && 'Quantity: '+quantity,
    message.trim() && 'Message: '+message.trim()
  ].filter(Boolean).join('\n')
  return 'https://wa.me/91'+recipient+'?text='+encodeURIComponent(text)
}

