import { Box, Card } from '@mui/material'
import React from 'react'

type Props = {}

const Slideshow = (props: Props) => {
  return (
     <Card sx={{maxHeight:'350px', borderRadius: 3, overflow: "hidden"}}>
      <Box
        component="img"
        src="/runners.webp"
        alt="Runners"
        sx={{
          width: "100%",
          height: "auto",
          objectFit: "cover", 
          display: "block",
        }}
      />
    </Card>
  )
}

export default Slideshow