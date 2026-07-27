export const randomNumber = () => {
    const min = 1
    const max = 10

    const random = Math.floor(Math.random() * (max - min + 1) + min)
    return random
}

