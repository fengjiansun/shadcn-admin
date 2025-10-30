import React, { useState } from 'react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { StarRating } from '@/components/ui/star-rating'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Separator } from '@/components/ui/separator'
import { ShieldCheck, MessageSquare, BookOpen, ThumbsUp, ThumbsDown } from 'lucide-react'

const HelpCenterPage = () => {
  // State for user rating
  const [rating, setRating] = useState<number>(0)
  const [review, setReview] = useState<string>('')
  const [submitted, setSubmitted] = useState<boolean>(false)
  
  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, you would send this data to a server
    console.log('Rating:', rating)
    console.log('Review:', review)
    setSubmitted(true)
    // Reset form after submission
    setTimeout(() => {
      setRating(0)
      setReview('')
      setSubmitted(false)
    }, 3000)
  }
  
  return (
    <div className='container mx-auto py-8 px-4 sm:px-6 lg:px-8'>
      <div className='mb-8'>
        <h1 className='text-3xl font-bold tracking-tight text-foreground mb-2'>Help Center</h1>
        <p className='text-muted-foreground'>Find answers to common questions or provide feedback.</p>
      </div>
      
      <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
        {/* Main content */}
        <div className='lg:col-span-2 space-y-6'>
          <Card>
            <CardHeader>
              <CardTitle>How can we help you?</CardTitle>
              <CardDescription>
                Browse our frequently asked questions or submit feedback about our product.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className='grid grid-cols-1 md:grid-cols-3 gap-4 mb-6'>
                <Card className='bg-primary/5 hover:bg-primary/10 transition-colors cursor-pointer'>
                  <CardContent className='p-4 flex flex-col items-center justify-center text-center space-y-2'>
                    <ShieldCheck className='w-8 h-8 text-primary' />
                    <h3 className='font-medium'>Security</h3>
                    <p className='text-sm text-muted-foreground'>Learn about our security practices</p>
                  </CardContent>
                </Card>
                <Card className='bg-primary/5 hover:bg-primary/10 transition-colors cursor-pointer'>
                  <CardContent className='p-4 flex flex-col items-center justify-center text-center space-y-2'>
                    <MessageSquare className='w-8 h-8 text-primary' />
                    <h3 className='font-medium'>Support</h3>
                    <p className='text-sm text-muted-foreground'>Get help from our support team</p>
                  </CardContent>
                </Card>
                <Card className='bg-primary/5 hover:bg-primary/10 transition-colors cursor-pointer'>
                  <CardContent className='p-4 flex flex-col items-center justify-center text-center space-y-2'>
                    <BookOpen className='w-8 h-8 text-primary' />
                    <h3 className='font-medium'>Documentation</h3>
                    <p className='text-sm text-muted-foreground'>Read our detailed documentation</p>
                  </CardContent>
                </Card>
              </div>
              
              <Separator className='my-6' />
              
              <div className='space-y-6'>
                <h2 className='text-xl font-semibold'>Submit Feedback</h2>
                <p className='text-muted-foreground'>
                  We value your feedback! Please let us know how we can improve our product.
                </p>
                
                <form onSubmit={handleSubmit} className='space-y-4'>
                  <div className='space-y-2'>
                    <label className='block font-medium text-foreground'>
                      How would you rate our product?
                    </label>
                    <StarRating
                      count={5}
                      value={rating}
                      step={0.5}
                      onChange={setRating}
                      showValue={true}
                      className='text-amber-400'
                    />
                  </div>
                  
                  <div className='space-y-2'>
                    <label className='block font-medium text-foreground'>
                      Share your thoughts (optional)
                    </label>
                    <Textarea
                      value={review}
                      onChange={(e) => setReview(e.target.value)}
                      placeholder='Tell us what you like or what we can improve...'
                      rows={5}
                      disabled={submitted}
                    />
                  </div>
                  
                  <Button
                    type='submit'
                    disabled={rating === 0 || submitted}
                    className='w-full sm:w-auto'
                  >
                    {submitted ? 'Submitting...' : 'Submit Feedback'}
                  </Button>
                  
                  {submitted && (
                    <div className='p-3 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-md text-green-700 dark:text-green-300'>
                      Thank you for your feedback! We appreciate your input.
                    </div>
                  )}
                </form>
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Sidebar */}
        <div className='space-y-6'>
          <Card>
            <CardHeader>
              <CardTitle>Popular Topics</CardTitle>
            </CardHeader>
            <CardContent className='space-y-3'>
              <div className='flex items-start space-x-3'>
                <ThumbsUp className='w-5 h-5 text-primary mt-0.5' />
                <div>
                  <h3 className='font-medium'>How to get started</h3>
                  <p className='text-sm text-muted-foreground'>A quick guide to help you get started</p>
                </div>
              </div>
              <div className='flex items-start space-x-3'>
                <ThumbsDown className='w-5 h-5 text-primary mt-0.5' />
                <div>
                  <h3 className='font-medium'>Troubleshooting</h3>
                  <p className='text-sm text-muted-foreground'>Common issues and their solutions</p>
                </div>
              </div>
              <div className='flex items-start space-x-3'>
                <MessageSquare className='w-5 h-5 text-primary mt-0.5' />
                <div>
                  <h3 className='font-medium'>Contact Support</h3>
                  <p className='text-sm text-muted-foreground'>Get in touch with our support team</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Need more help?</CardTitle>
            </CardHeader>
            <CardContent className='space-y-4'>
              <p className='text-muted-foreground'>
                If you can't find what you're looking for, please contact our support team.
              </p>
              <Button className='w-full'>Contact Support</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default HelpCenterPage