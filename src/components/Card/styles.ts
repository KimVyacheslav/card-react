import styled from "styled-components";
import Foto from "../Card/cardFoto.png";
export const CardBox = styled.div`
  border-radius: 15px;
  width: 300px;
  box-shadow: 0 4px 20px 5px rgba(0, 0, 0, 0.1);
  background-color: #fff;
	display: flex;
	flex-direction: column;
	padding: 10px 10px 2px 10px;
`

export const CardPicter = styled.img.attrs({
src:Foto
})`
  border-radius: 10px;
  min-width: 280px;
`
export const CardContentWrap = styled.div`
  padding: 20px;
	display: flex;
	flex-direction: column;
	gap: 20px;
`

export const CardTitle = styled.h1`
  font-weight: 700;
  font-size: 16px;
  color: #000;
`
export const CardText = styled.p`
  font-weight: 500;
  font-size: 12px;
  line-height: 1.6;
  color: #abb3ba;
`

export const CardButtonBox = styled.div`
	display: flex;
	gap: 12px;
`

export const CardBaseButton = styled.button`
	width: 86px;
	height: 30px;
  background-color: #ffffff;
  border: 2px solid #4e71fe;
  border-radius: 5px;
  font-weight: 700;
  font-size: 10px;
  line-height: 2;
  color: #4e71fe;
`

export const CardButton = styled(CardBaseButton)`
  background-color: #4e71fe;
  color: #fff;
  border: none;
  
  &:hover {
 background-color: #395bf5;
  }
`

export const CardButtonSecondary = styled(CardBaseButton)`
  background-color: transparent;
  color: #4e71fe;
  border: 2px solid #4e71fe;
  
  &:hover {
  background-color: rgba(78, 113, 254, 0.05);
  }
`