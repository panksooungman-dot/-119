export type CompanyInfo = {
  name: string
  nameEn: string
  ceo: string
  phone: string
  address: string
  email: string
  businessHours: string
  slogan: string
  subSlogan: string
}

export type Stat = {
  label: string
  value: number
  suffix: string
  duration: number
}

export type Service = {
  id: number
  title: string
  description: string
  icon: string
  image: string
  features: string[]
}

export type ProcessStep = {
  step: number
  title: string
  description: string
  icon: string
}

export type Portfolio = {
  id: number
  title: string
  category: string
  area: string
  duration: string
  image: string
}

export type Reason = {
  title: string
  description: string
}
