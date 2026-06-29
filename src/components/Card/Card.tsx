import {
	CardButton,
	CardBox,
	CardButtonBox,
	CardPicter,
	CardText,
	CardTitle,
	CardButtonSecondary, CardContentWrap
} from "./styles.ts";

function Card() {
	
	return <CardBox>
		<CardPicter></CardPicter>
		<CardContentWrap>
			<CardTitle>Headline</CardTitle>
			<CardText>Faucibus. Faucibus. Sit sit sapien sit tempusrisu ut. Sit molestie ornare in venen.</CardText>
			<CardButtonBox>
				<CardButton>See more</CardButton>
				<CardButtonSecondary>Save</CardButtonSecondary>
			</CardButtonBox>
		</CardContentWrap>
	</CardBox>
	
}

export default Card
