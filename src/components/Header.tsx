import { useState } from 'react'
import { Flex, Button, Heading } from '@chakra-ui/react'


function Header() {
  const [lang, setLang] = useState(false);
  function changeLang() {
    setLang(lang ? false : true);
  }

  return (
    <header className='header'>
      <Flex justifyContent="space-between">
        <div className="headerLogo">
          <Heading as="h1" size="lg">
            MyFlightSearchBaby
          </Heading>
        </div>
        <Flex gap="4">
          <div>
            <Button>
              Profile
            </Button>
          </div>
          <div>
              <Button onClick={changeLang}>
                  {lang ? 'Русский' : 'English'}
              </Button>
          </div>
        </Flex>
      </Flex>
    </header>
  )
}

export default Header
