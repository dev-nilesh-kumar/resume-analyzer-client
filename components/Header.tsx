import Link from "./common/Link";
import Logo from "./icons/Logo";

const navMap = [
    { id: 'analyze', text: 'Analyze', goTo: '/analyze', background: 'bg-(--secondary-color)', textColor: 'text-(--primary-color)', border: ''},
    { id: 'history', text: 'History', goTo: '/history', background: '', textColor: '', border: ''},
    { id: 'singin', text: 'Sign In', goTo: '/signin', background: '', textColor: '', border: 'border-(--border-color) border-1'},
]

const Header = () => {
  return (
    <header className="bg-(--white-bg) border-b border-(--border-color)">
        <div className="flex justify-between mx-30 px-6 py-3.5">
            <Logo />
            <nav className="flex gap-2">
                {
                    navMap.map((navItem) => {
                        return (
                            <Link key={navItem.id} text={navItem.text} goTo={navItem.goTo} background={navItem.background} textColor={navItem.textColor} border={navItem.border}/>
                        )
                    })
                }
            </nav>
        </div>
    </header>
  )
}

export default Header